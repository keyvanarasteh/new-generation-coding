package main

import (
	"encoding/json"
	"errors"
	"fmt"
	"os"
	"reflect"
)

type fixtureCase struct {
	CaseID        string
	Input         map[string]json.RawMessage
	Expected      json.RawMessage
	ExpectedError string
}

type fixtureSuite struct {
	FixtureID string
	Cases     []fixtureCase
}

type fixtureInput = map[string]json.RawMessage

func integer(raw json.RawMessage) (int, bool) {
	var value *int
	err := json.Unmarshal(raw, &value)
	if err != nil || value == nil {
		return 0, false
	}
	return *value, true
}

func booking(input fixtureInput) (any, error) {
	free, valid := integer(input["freeSeats"])
	if !valid || free < 0 {
		return nil, errors.New("INVALID_FREE_SEATS")
	}
	return free > 0, nil
}

func groupBooking(input fixtureInput, requestedField string) (any, error) {
	free, freeOK := integer(input["freeSeats"])
	requested, requestedOK := integer(input[requestedField])
	var permission *bool
	err := json.Unmarshal(input["hasPermission"], &permission)
	if !freeOK || free < 0 || !requestedOK || requested < 1 || err != nil || permission == nil {
		return nil, errors.New("INVALID_GROUP_BOOKING")
	}
	return *permission && requested <= free, nil
}

func countOpenRooms(input fixtureInput) (any, error) {
	var counts []json.RawMessage
	if err := json.Unmarshal(input["seatCounts"], &counts); err != nil || counts == nil {
		return nil, errors.New("INVALID_SEAT_LIST")
	}
	open := 0
	for _, item := range counts {
		seats, valid := integer(item)
		if !valid || seats < 0 {
			return nil, errors.New("INVALID_SEAT_LIST")
		}
		if seats > 0 {
			open++
		}
	}
	return open, nil
}

func run(path string) error {
	content, err := os.ReadFile(path)
	if err != nil {
		return err
	}
	var suites []fixtureSuite
	if err := json.Unmarshal(content, &suites); err != nil {
		return err
	}

	evaluators := map[string]func(fixtureInput) (any, error){
		"fixture-booking-capacity": booking,
		"fixture-multi-lang-booking-port": func(input fixtureInput) (any, error) {
			return groupBooking(input, "requested")
		},
		"fixture-extended-group-booking": func(input fixtureInput) (any, error) {
			return groupBooking(input, "requestedSeats")
		},
		"fixture-list-count-cross-lang": countOpenRooms,
	}

	suitesRun, casesRun := 0, 0
	for _, suite := range suites {
		evaluate, ok := evaluators[suite.FixtureID]
		if !ok {
			continue
		}
		suitesRun++
		for _, fixture := range suite.Cases {
			actual, actualErr := evaluate(fixture.Input)
			caseName := suite.FixtureID + "." + fixture.CaseID
			if fixture.ExpectedError != "" {
				if actualErr == nil || actualErr.Error() != fixture.ExpectedError {
					return fmt.Errorf("%s: got %v, expected %s", caseName, actualErr, fixture.ExpectedError)
				}
			} else {
				data, err := json.Marshal(actual)
				if err != nil {
					return err
				}
				var value, expected any
				if err := json.Unmarshal(data, &value); err != nil {
					return err
				}
				if err := json.Unmarshal(fixture.Expected, &expected); err != nil {
					return err
				}
				if actualErr != nil || !reflect.DeepEqual(value, expected) {
					return fmt.Errorf("%s: got %v (%v), expected %v", caseName, value, actualErr, expected)
				}
			}
			casesRun++
		}
	}
	if suitesRun != len(evaluators) {
		return fmt.Errorf("ran %d of %d Go fixture suites", suitesRun, len(evaluators))
	}
	fmt.Printf("Go shared fixtures: %d cases across %d suites passed.\n", casesRun, suitesRun)
	return nil
}

func main() {
	if len(os.Args) != 2 {
		fmt.Fprintln(os.Stderr, "Usage: go run examples/expanded/contracts.go examples/expanded/cases.json")
		os.Exit(2)
	}
	if err := run(os.Args[1]); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
