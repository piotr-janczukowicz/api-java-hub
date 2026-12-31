# api-java-hub

Java 21 libraries for GitHub, GitLab and Bitbucket: call the REST or GraphQL API, work with it as objects, and receive
webhooks. Each library works on its own, and the ones for one platform fit together.

> Unofficial. These projects are not made, endorsed or sponsored by GitHub, GitLab or Atlassian.

## Find your library

The [library picker](https://piotr-janczukowicz.github.io/api-java-hub/) shows the dependency to copy and a short example. Or choose here:

| I want to | GitHub | GitLab | Bitbucket Cloud |
|---|---|---|---|
| work with objects that have methods | [github-sdk](https://github.com/piotr-janczukowicz/github-sdk) | [gitlab-sdk](https://github.com/piotr-janczukowicz/gitlab-sdk) | [bitbucket-cloud-sdk](https://github.com/piotr-janczukowicz/bitbucket-cloud-sdk) |
| call the REST API with typed requests and answers | [github-rest-client](https://github.com/piotr-janczukowicz/github-rest-client) | [gitlab-rest-client](https://github.com/piotr-janczukowicz/gitlab-rest-client) | [bitbucket-cloud-rest-client](https://github.com/piotr-janczukowicz/bitbucket-cloud-rest-client) |
| query the GraphQL API | [github-graphql-client](https://github.com/piotr-janczukowicz/github-graphql-client) | [gitlab-graphql-client](https://github.com/piotr-janczukowicz/gitlab-graphql-client) | - |
| receive webhooks | [github-webhook](https://github.com/piotr-janczukowicz/github-webhook) | [gitlab-webhook](https://github.com/piotr-janczukowicz/gitlab-webhook) | [bitbucket-cloud-webhook](https://github.com/piotr-janczukowicz/bitbucket-cloud-webhook) |

- **Not sure?** Start with the SDK. It brings the REST client, which you can call directly for anything the SDK does not
  cover.
- **Only a few fields of many objects?** The GraphQL client fetches exactly the fields your code reads.
- **A bot that reacts and then acts?** Combine the webhook library with the SDK or a client.

## Supported products

| Product | SDK and REST | GraphQL | Webhooks |
|---|---|---|---|
| github.com | yes | yes | yes |
| GitHub Enterprise Cloud | yes | yes | yes |
| GitHub Enterprise Server | yes | - | yes |
| gitlab.com | yes | yes | yes |
| GitLab Dedicated | yes | yes | yes |
| GitLab self-managed | yes | yes | yes |
| Bitbucket Cloud | yes | - | yes |
| Bitbucket Data Center | [transport](#shared-building-blocks) only | - | - |

The README of each library names the releases and API versions it covers.

## GitHub

```java
try (GitHubClient client = GitHubClients.create(AuthenticationProviders.bearer(System.getenv("GITHUB_TOKEN")), "my-app/1.0")) {
    GitHubSdk sdk = GitHubSdk.of(client);

    Repository repository = sdk.repository("octocat", "Hello-World");
    Issue issue = repository.createIssue("Found a bug");
    issue.comment("Looking into it");
    issue.close();
}
```

| Library | What it does | Maven Central |
|---|---|---|
| [github-sdk](https://github.com/piotr-janczukowicz/github-sdk) | Immutable objects over the REST client: `repository.createIssue(...)`, `pullRequest.merge()`. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/github-sdk)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/github-sdk) |
| [github-rest-client](https://github.com/piotr-janczukowicz/github-rest-client) | Typed client for the [GitHub REST API](https://docs.github.com/en/rest), generated from GitHub's own OpenAPI descriptions. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/github-rest-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/github-rest-client) |
| [github-graphql-client](https://github.com/piotr-janczukowicz/github-graphql-client) | Typed client for the [GitHub GraphQL API](https://docs.github.com/en/graphql): a query is a lambda over generated selectors. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/github-graphql-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/github-graphql-client) |
| [github-webhook](https://github.com/piotr-janczukowicz/github-webhook) | A record for every documented event, a decoder, and a receiver that verifies the signature. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/github-webhook)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/github-webhook) |

## GitLab

```java
try (GitLabClient client = GitLabClients.create(
        GitLabAuthenticationProviders.personalToken(System.getenv("GITLAB_TOKEN")), "my-app/1.0")) {
    GitLabSdk sdk = GitLabSdk.of(client);

    Project project = sdk.project("my-group/my-project");
    Issue issue = project.createIssue("Found a bug");
    issue.comment("Looking into it");
    issue.close();
}
```

| Library | What it does | Maven Central |
|---|---|---|
| [gitlab-sdk](https://github.com/piotr-janczukowicz/gitlab-sdk) | Immutable objects over the REST client: `project.createIssue(...)`, `mergeRequest.merge()`. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/gitlab-sdk)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/gitlab-sdk) |
| [gitlab-rest-client](https://github.com/piotr-janczukowicz/gitlab-rest-client) | Typed client for the [GitLab REST API](https://docs.gitlab.com/api/rest/), with an optional check of the tier a call needs. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/gitlab-rest-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/gitlab-rest-client) |
| [gitlab-graphql-client](https://github.com/piotr-janczukowicz/gitlab-graphql-client) | Typed client for the [GitLab GraphQL API](https://docs.gitlab.com/api/graphql/): a query is a lambda over generated selectors. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/gitlab-graphql-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/gitlab-graphql-client) |
| [gitlab-webhook](https://github.com/piotr-janczukowicz/gitlab-webhook) | A record for every documented project and group event, a decoder, and a receiver that checks the signature or the secret token. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/gitlab-webhook)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/gitlab-webhook) |

## Bitbucket

```java
try (BitbucketClient client = BitbucketClients.create(
        BitbucketAuthenticationProviders.accessToken(System.getenv("BITBUCKET_TOKEN")), "my-app/1.0")) {
    BitbucketSdk sdk = BitbucketSdk.of(client);

    Repository repository = sdk.repository("my-workspace", "my-repo");
    PullRequest pullRequest = repository.newPullRequest("Add login", "feature/login").send();
    pullRequest.comment("Ready for review");
    pullRequest.merge();
}
```

| Library | What it does | Maven Central |
|---|---|---|
| [bitbucket-cloud-sdk](https://github.com/piotr-janczukowicz/bitbucket-cloud-sdk) | Immutable objects over the REST client: `repository.newPullRequest(...)`, `pullRequest.approve()`. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/bitbucket-cloud-sdk)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/bitbucket-cloud-sdk) |
| [bitbucket-cloud-rest-client](https://github.com/piotr-janczukowicz/bitbucket-cloud-rest-client) | Typed client for the [Bitbucket Cloud REST API](https://developer.atlassian.com/cloud/bitbucket/rest/). | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/bitbucket-cloud-rest-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/bitbucket-cloud-rest-client) |
| [bitbucket-cloud-webhook](https://github.com/piotr-janczukowicz/bitbucket-cloud-webhook) | A record for every event a repository or workspace webhook can subscribe to, a decoder, and a receiver that checks the signature. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/bitbucket-cloud-webhook)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/bitbucket-cloud-webhook) |

## What they have in common

- **Typed and immutable.** Requests, answers and events are Java records.
- **Built for change.** A value, field or event the platform adds later does not fail your code.
- **Limits and pages are handled.** Rate limits are waited out, and lists are followed page by page as you read them.
- **Webhooks are checked first.** The receiver verifies a delivery before it parses anything.
- **The same names.** What you learn on one platform carries over to the others.

## Shared building blocks

The clients and SDKs bring these with them, so you rarely add one yourself.

| Library | What it does | Maven Central |
|---|---|---|
| [github-client](https://github.com/piotr-janczukowicz/github-client) | Transport for the GitHub APIs: authentication, retries, rate limits, error mapping and pagination. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/github-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/github-client) |
| [gitlab-client](https://github.com/piotr-janczukowicz/gitlab-client) | The same for the GitLab APIs. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/gitlab-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/gitlab-client) |
| [bitbucket-client](https://github.com/piotr-janczukowicz/bitbucket-client) | The same for the REST APIs of Bitbucket Cloud and Bitbucket Data Center. | [![Maven Central](https://img.shields.io/maven-central/v/io.github.piotr-janczukowicz/bitbucket-client)](https://central.sonatype.com/artifact/io.github.piotr-janczukowicz/bitbucket-client) |

[common-core](https://github.com/piotr-janczukowicz/common-core) holds what all of them share: the HTTP stack, JSON, the GraphQL base and webhook decoding.

## Disclaimer

The libraries are new and not yet proven in production. Verify the behavior of any operation you depend on; the README of
each library says how it is tested.

"GitHub", "GitLab" and "Bitbucket" are trademarks of their owners, used here only to say what the libraries talk to.

## License

[MIT](LICENSE)
