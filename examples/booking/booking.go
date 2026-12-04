package main

import (
	_ "embed"
	"encoding/json"
	"fmt"
)

//go:embed cases.json
var contract []byte

type bookingCase struct {
	FreeSeats int  `json:"freeSeats"`
	Expected  bool `json:"expected"`
}

func canBook(freeSeats int) bool {
	return freeSeats > 0
}

func main() {
	var cases []bookingCase
	if err := json.Unmarshal(contract, &cases); err != nil {
		panic(err)
	}
	for _, check := range cases {
		actual := canBook(check.FreeSeats)
		if actual != check.Expected {
			panic(fmt.Sprintf("canBook(%d): expected %t, got %t", check.FreeSeats, check.Expected, actual))
		}
		fmt.Printf("PASS canBook(%d) -> %t\n", check.FreeSeats, actual)
	}
}
