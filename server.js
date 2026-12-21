// Harbor API mock for the URL-encoding tests on gitlab.local, data set v3.
// Data set v2 is kept unchanged. v3 only adds repository "fonataka/a" (one artifact),
// as a control for the "fonataka/a?x" case: a normal "a" page should show that artifact.
// ARTIFACTS keys are the repository name after "fonataka/", as Express decodes it.
//
// Data set v4 adds repository "fonataka/img" for the digest steering test (pushState + tooltip class).
// Its only artifact has a digest that passes GitLab's check_path_traversal! (no two dots in a row)
// and becomes real "../" segments after strip_tags (ArtifactEntity#digest).
// In the SPA the digest link pushes it as a route param, the tags request is steered to
// STEER_TARGET (default: branches API of project STEER_PID) and every branch name is shown as a tag name,
// so the pull-command tooltip renders the HTML in the branch name (class, id, data-*).
// Set STEER_PID (project id that holds the payload branch) or STEER_TARGET (any path, keep the trailing "?").
const express = require('express');

const app = express();

const STEER_PID = process.env.STEER_PID || '36';
const STEER_TARGET = process.env.STEER_TARGET || `tw-5/testwork11/poda_t2-group/pelo/-/raw/main/e.json?`;
const STEER_TARGET2 = process.env.STEER_TARGET || `tw-5/testwork11/poda_t2-group/pelo/raw/main/e.json?`;
const STEER_HIDDEN_DOTS = '.<i></i>.'; // check sees ".<i></i>.", strip_tags leaves ".."
const STEER_DIGEST = `sha256:0000/${Array(10).fill(STEER_HIDDEN_DOTS).join('/')}/${STEER_TARGET}`;
const STEER_DIGEST3 = `sha256:0000/${Array(10).fill(STEER_HIDDEN_DOTS).join('\\')}\\tw-5\\testwork11\\poda_t2-group\\pelo\\-\\raw\\main\\merge_requests\\1\\c`;
const STEER_DIGEST4 = `sha256:0000/${Array(10).fill(STEER_HIDDEN_DOTS).join('\\')}\\tw-5\\testwork11\\poda_t2-group\\pelo\\-\\merge_requests\\1`;
const STEER_DIGEST2 = `sha256:0000/${Array(10).fill(STEER_HIDDEN_DOTS).join('/')}/${STEER_TARGET2}`;

const REPOSITORIES = [
  { id: 225, name: 'fonataka/web-frontendpoda', artifact_count: 3, pull_count: 11, creation_time: '2026-10-02T06:11:00.000Z', update_time: '2026-12-01T08:15:30.111Z' },
  { id: 226, name: 'fonataka/..', artifact_count: 2, pull_count: 5, creation_time: '2026-10-09T12:40:00.000Z', update_time: '2026-11-15T16:20:00.000Z' },
  { id: 227, name: 'fonataka/a?x', artifact_count: 2, pull_count: 8, creation_time: '2026-10-14T09:05:00.000Z', update_time: '2026-11-22T11:45:00.000Z' },
  { id: 228, name: 'fonataka/a#x', artifact_count: 1, pull_count: 3, creation_time: '2026-10-20T13:30:00.000Z', update_time: '2026-11-29T07:10:00.000Z' },
  { id: 229, name: 'fonataka/a%2fb', artifact_count: 3, pull_count: 6, creation_time: '2026-10-25T15:50:00.000Z', update_time: '2026-12-03T18:25:00.000Z' },
  { id: 230, name: STEER_DIGEST4, artifact_count: 2, pull_count: 9, creation_time: '2026-11-01T10:00:00.000Z', update_time: '2026-12-04T09:35:00.000Z' },
  { id: 231, name: STEER_DIGEST3, artifact_count: 1, pull_count: 2, creation_time: '2026-12-01T09:00:00.000Z', update_time: '2026-12-05T10:20:00.000Z' },
 { id: 231, name: 'fonataka/x\\..\\..\\..\\someTest\\poda', artifact_count: 1, pull_count: 2, creation_time: '2026-12-01T09:00:00.000Z', update_time: '2026-12-05T10:20:00.000Z' },
 { id: 231, name: 'fonataka/x\\%2e%2e\\%2e%2e\\%2e%2e\\someTest\\poda', artifact_count: 1, pull_count: 2, creation_time: '2026-12-01T09:00:00.000Z', update_time: '2026-12-05T10:20:00.000Z' },
 // { id: 231, name: 'fonataka/x\\%252e%252e\\%252e%252e\\%252e%252e\\someTest\\poda', artifact_count: 1, pull_count: 2, creation_time: '2026-12-01T09:00:00.000Z', update_time: '2026-12-05T10:20:00.000Z' },
  { id: 232, name: 'fonataka/img', artifact_count: 1, pull_count: 1, creation_time: '2026-12-06T09:00:00.000Z', update_time: '2026-12-06T10:00:00.000Z' },
];
 
const ARTIFACTS = {
  'web-frontendpoda': [
    { id: 7001, digest: 'sha256:5fccd85884918be812c34ea89e4d0f40239ed5f8cc8904d4619f9b0abedcb403', tags: ['v2-latest', 'v2-canary'], size: 73400320, push_time: '2026-12-01T08:15:30.111Z' },
    { id: 7002, digest: 'sha256:959424fc2cae0a286e3c6085596fc6fbcf5ad9e3dc8b15e4009a076d279a9991', tags: ['v2-stable'], size: 41943040, push_time: '2026-11-28T17:02:44.520Z' },
    { id: 7003, digest: 'sha256:3b3caed289a6ed8539dc97f9eefc8a815673a0d11f56623c0eced644e377b5f2', tags: ['v2-rc1'], size: 104857600, push_time: '2026-11-20T09:40:05.902Z' },
  ],
  '..': [
    { id: 7004, digest: 'sha256:b5ebcabc7ebb10be64515e2c81197588b00284d1c678fb15beb182da83a977ef', tags: ['v2-dotdot'], size: 12582912, push_time: '2026-11-15T16:20:00.000Z' },
    { id: 7005, digest: 'sha256:8543296a99398f74f90c0436a748f622dc46e9003fffd5b1a4fc3bb0f17e20ab', tags: ['v2-dotdot-old'], size: 15728640, push_time: '2026-11-02T11:00:00.000Z' },
  ],
  'a?x': [
    { id: 7006, digest: 'sha256:d133887fd62effdd73a41c1c4d0159226a21a5af56c1d3c6538891c4b8eeb03c', tags: ['v2-question'], size: 20971520, push_time: '2026-11-22T11:45:00.000Z' },
    { id: 7007, digest: 'sha256:c8d45058a3174c47d5e342705c2d532227982e1e378bf9cd9b0d853ba0d93b04', tags: ['v2-question-old'], size: 31457280, push_time: '2026-10-30T08:20:00.000Z' },
  ],
  'a#x': [
    { id: 7008, digest: 'sha256:7016e2e0cc2dd47082400146c89d3f2b4b02e47f3a7e20454ab302886f8d7491', tags: ['v2-hash'], size: 9437184, push_time: '2026-11-29T07:10:00.000Z' },
  ],
  'a%2fb': [
    { id: 7009, digest: 'sha256:3cef3642a257b0f3b103f5316eaeb5094f5a40180f437f676e44dac5fd4b0e1e', tags: ['v2-slash-a'], size: 52428800, push_time: '2026-12-03T18:25:00.000Z' },
    { id: 7010, digest: 'sha256:d6c6402dc7595ea8c3d01101065106d3db94bc8b5ad983f8b188df9d959c458f', tags: ['v2-slash-b'], size: 62914560, push_time: '2026-11-18T14:05:00.000Z' },
    { id: 7011, digest: 'sha256:6bfd2bcb89c72605aec5a93c4662b8a0bf32f7d872455975a4ce8d2f63f6352c', tags: ['v2-slash-c'], size: 73400320, push_time: '2026-10-27T10:30:00.000Z' },
  ],
  '..x': [
    { id: 7012, digest: 'sha256:29bb13d484c0f36d0e063085f8c458aaf9442f4b0ba25e12617640195a4bb2ad', tags: ['v2-dotx'], size: 83886080, push_time: '2026-12-04T09:35:00.000Z' },
    { id: 7013, digest: 'sha256:01e6085f96b97f633cd9110ab6b0bd4fe0f6a4a9529e018f4a3a0d118158b499', tags: ['v2-dotx-rc'], size: 94371840, push_time: '2026-11-10T19:50:00.000Z' },
  ],
  a: [
    { id: 7014, digest: 'sha256:4e1f0c7a9b2d6e8f35a1c0d4b7e9f2a6c8d1b3e5f7a9c2d4e6b8f0a1c3d5e7f9', tags: ['v3-a-latest'], size: 47185920, push_time: '2026-12-05T10:20:00.000Z' },
  ],
  img: [
    { id: 7015, digest: STEER_DIGEST, tags: ['v4-steer'], size: 1234, push_time: '2026-12-06T10:00:00.000Z' },
    { id: 7025, digest: STEER_DIGEST2, tags: ['v4-steer'], size: 1234, push_time: '2026-12-06T10:00:00.000Z' }
  ],
};
 
const shortName = (raw) => raw.replace(/^fonataka\//, '');
 
const toArtifact = (repoName, { id, digest, tags, size, push_time }) => ({
  id,
  type: 'IMAGE',
  media_type: 'application/vnd.docker.container.image.v1+json',
  manifest_media_type: 'application/vnd.docker.distribution.manifest.v2+json',
  artifact_type: 'IMAGE',
  project_id: 42,
  repository_name: `fonataka/${repoName}`,
  digest,
  size,
  push_time,
  pull_time: null,
  extra_attrs: { architecture: 'arm64', os: 'linux' },
  annotations: null,
  references: [],
  tags: tags.map((name, i) => ({
    id: id * 10 + i,
    artifact_id: id,
    name,
    push_time,
    pull_time: null,
    immutable: false,
    signed: false,
  })),
  addition_links: {},
  scan_overview: {},
});
 
const JSON_HEADERS = { 'Content-Type': 'application/json', 'Cache-Control': 'no-cache' };
 
app.get('/api/v2.0/projects/:project/repositories', (req, res) => {
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(REPOSITORIES.length) });
  res.status(200).json(
    REPOSITORIES.map(({ id, name, artifact_count, pull_count, creation_time, update_time }) => ({
      id,
      name,
      artifact_count,
      project_id: 42,
      pull_count,
      creation_time,
      update_time,
    })),
  );
});
 
app.get('/api/v2.0/projects/:project/repositories/*/artifacts', (req, res) => {
  const repo = shortName(req.params[0]);
  const artifacts = (ARTIFACTS[repo] || []).map((a) => toArtifact(repo, a));
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(artifacts.length) });
  res.status(200).json(artifacts);
});
 
app.get('/api/v2.0/projects/:project/repositories/*/artifacts/:digest/tags', (req, res) => {
  const repo = shortName(req.params[0]);
  const artifact = (ARTIFACTS[repo] || []).find((a) => a.digest === req.params.digest);
  const tags = artifact ? toArtifact(repo, artifact).tags : [];
  res.set({ ...JSON_HEADERS, 'X-Total-Count': String(tags.length) });
  res.status(200).json(tags);
});
 
module.exports = app;
 
