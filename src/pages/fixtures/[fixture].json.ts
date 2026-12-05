import type { APIRoute, GetStaticPaths } from 'astro';
import { suites } from '../../content/expansion/fixtures';

export const getStaticPaths = (() => suites.map((suite) => ({
  params: { fixture: suite.fixtureId },
  props: { suite },
}))) satisfies GetStaticPaths;

export const GET: APIRoute = ({ props }) =>
  new Response(JSON.stringify(props.suite, null, 2) + '\n', {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
