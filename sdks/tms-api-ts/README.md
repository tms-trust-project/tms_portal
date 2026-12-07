# tms-api-ts@0.1.0

A TypeScript SDK client for the localhost API.

## Usage

First, install the SDK from npm.

```bash
npm install tms-api-ts --save
```

Next, try it out.


```ts
import {
  Configuration,
  ClientsApi,
} from 'tms-api-ts';
import type { GetClientByIdRequest } from 'tms-api-ts';

async function example() {
  console.log("🚀 Testing tms-api-ts SDK...");
  const api = new ClientsApi();

  const body = {
    // string
    clientId: clientId_example,
  } satisfies GetClientByIdRequest;

  try {
    const data = await api.getClientById(body);
    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

// Run the test
example().catch(console.error);
```


## Documentation

### API Endpoints

All URIs are relative to *http://localhost:3000*

| Class | Method | HTTP request | Description
| ----- | ------ | ------------ | -------------
*ClientsApi* | [**getClientById**](docs/ClientsApi.md#getclientbyid) | **GET** /clients/{client_id} | Find a client by its client identifier.
*ClientsApi* | [**listAllowedRedirectsForClient**](docs/ClientsApi.md#listallowedredirectsforclient) | **GET** /clients/{client_id}/allowed-redirects | List all redirect URIs for a client
*ClientsApi* | [**listClients**](docs/ClientsApi.md#listclients) | **GET** /clients | List all clients
*DelegationsApi* | [**addDelegation**](docs/DelegationsApi.md#adddelegation) | **POST** /delegations | Create a delegation after verifying that the authenticated user recently logged in to the requested resource provider.
*DelegationsApi* | [**deleteDelegation**](docs/DelegationsApi.md#deletedelegation) | **DELETE** /delegations/{client_name}/{delegation_id} | Deletes the specified delegation for the
*DelegationsApi* | [**listDelegations**](docs/DelegationsApi.md#listdelegations) | **GET** /delegations | List all the delegations issued by the the requesting client and tms identity
*DelegationsApi* | [**listDelegationsByClientId**](docs/DelegationsApi.md#listdelegationsbyclientid) | **GET** /delegations/{client_name} | List all the delegations issued for a tms identity by the client identifier provided in the request. Normal clients can only list their own delegations. The TMS client can list delegations for any client.
*InstitutionsApi* | [**getInstitutionById**](docs/InstitutionsApi.md#getinstitutionbyid) | **GET** /institutions/{institution_id} | Find an institution by its institution identifier.
*InstitutionsApi* | [**listInstitutions**](docs/InstitutionsApi.md#listinstitutions) | **GET** /institutions | List all institutions.
*LoginApi* | [**listIdentityProviders**](docs/LoginApi.md#listidentityproviders) | **GET** /login/idps | List identity providers configured for TMS login.
*LoginApi* | [**login**](docs/LoginApi.md#login) | **GET** /login | Start a portal login through an approved institution.
*LoginApi* | [**loginCallback**](docs/LoginApi.md#logincallback) | **GET** /login/callback | Complete a portal login after the identity provider redirects back to TMS.
*LoginApi* | [**login_0**](docs/LoginApi.md#login_0) | **POST** /login | Start a portal login through an approved institution.
*LoginApi* | [**logout**](docs/LoginApi.md#logout) | **POST** /logout | Revoke the current TMS token, clear its cookie, and start identity-provider logout.
*LoginApi* | [**logoutIdp**](docs/LoginApi.md#logoutidp) | **GET** /logout/idp | Redirect from Globus logout to the institution\&#39;s configured identity-provider logout page.
*LoginApi* | [**whoami**](docs/LoginApi.md#whoami) | **GET** /login/whoami | Return identity information from the authenticated user\&#39;s TMS token.
*OAuthApi* | [**authorizeOauth**](docs/OAuthApi.md#authorizeoauth) | **GET** /oauth2/authorize | Start an OAuth 2.0 authorization-code flow for a registered TMS client.
*OAuthApi* | [**createOauthToken**](docs/OAuthApi.md#createoauthtoken) | **POST** /oauth2/tokens | Exchange an OAuth authorization code for a TMS access token.
*OAuthApi* | [**oauthCallback**](docs/OAuthApi.md#oauthcallback) | **GET** /oauth2/callback | Complete the upstream identity-provider callback and redirect the browser to the client.
*ResourcesApi* | [**authorizeResourceProvider**](docs/ResourcesApi.md#authorizeresourceprovider) | **GET** /resources/providers/authorize | Start OAuth authorization for linking an authenticated user\&#39;s resource-provider account.
*ResourcesApi* | [**getResource**](docs/ResourcesApi.md#getresource) | **GET** /resources/{provider_id}/{provider_account_id} | List resources for an account at a resource provider.
*ResourcesApi* | [**listLinkedResourceProviders**](docs/ResourcesApi.md#listlinkedresourceproviders) | **GET** /resources/providers/links | List resource-provider accounts linked to the authenticated TMS identity.
*ResourcesApi* | [**listResourceProviders**](docs/ResourcesApi.md#listresourceproviders) | **GET** /resources/providers | List resource providers, optionally restricting the result to providers already linked by the user.
*ResourcesApi* | [**resourceProviderCallback**](docs/ResourcesApi.md#resourceprovidercallback) | **GET** /resources/providers/callback | Complete a resource-provider OAuth login and link the account to the TMS identity.
*ResourcesApi* | [**unlinkResourceProvider**](docs/ResourcesApi.md#unlinkresourceprovider) | **DELETE** /resources/providers/links/{resource_provider_link_id} | Remove a resource-provider account link from the authenticated TMS identity.
*WellKnownApi* | [**getJwks**](docs/WellKnownApi.md#getjwks) | **GET** /{client_id}/jwks.json | Return the JSON Web Key Set used to verify TMS tokens issued for a registered client.
*WellKnownApi* | [**getOpenidConfiguration**](docs/WellKnownApi.md#getopenidconfiguration) | **GET** /{client_id}/.well-known/openid-configuration | Return this TMS client\&#39;s OpenID Connect discovery document.


### Models

- [AccessToken](docs/AccessToken.md)
- [AddDelegationRequestBody](docs/AddDelegationRequestBody.md)
- [AddDelegationResponse](docs/AddDelegationResponse.md)
- [AllowedRedirect](docs/AllowedRedirect.md)
- [Client](docs/Client.md)
- [ClientDetails](docs/ClientDetails.md)
- [Delegation](docs/Delegation.md)
- [GlobusConfiguration](docs/GlobusConfiguration.md)
- [GrantType](docs/GrantType.md)
- [IdentityProvider](docs/IdentityProvider.md)
- [IdpConfig](docs/IdpConfig.md)
- [Institution](docs/Institution.md)
- [JsonWebKeyResponse](docs/JsonWebKeyResponse.md)
- [JwkSetResponse](docs/JwkSetResponse.md)
- [OAuthTokenRequest](docs/OAuthTokenRequest.md)
- [OAuthTokenResponse](docs/OAuthTokenResponse.md)
- [OpenidConfiguration](docs/OpenidConfiguration.md)
- [Resource](docs/Resource.md)
- [ResourceAccountLink](docs/ResourceAccountLink.md)
- [ResourceAccountLogin](docs/ResourceAccountLogin.md)
- [ResourceProvider](docs/ResourceProvider.md)
- [TmsErrorResponse](docs/TmsErrorResponse.md)
- [WhoAmIResponse](docs/WhoAmIResponse.md)

### Authorization

Endpoints do not require authorization.


## About

This TypeScript SDK client supports the [Fetch API](https://fetch.spec.whatwg.org/)
and is automatically generated by the
[OpenAPI Generator](https://openapi-generator.tech) project:

- API version: `1.0.0`
- Package version: `0.1.0`
- Generator version: `7.28.0`
- Build package: `org.openapitools.codegen.languages.TypeScriptFetchClientCodegen`

The generated npm module supports the following:

- Environments
  * Node.js
  * Webpack
  * Browserify
- Language levels
  * ES5 - you must have a Promises/A+ library installed
  * ES6
- Module systems
  * CommonJS
  * ES6 module system


## Development

### Building

To build the TypeScript source code, you need to have Node.js and npm installed.
After cloning the repository, navigate to the project directory and run:

```bash
npm install
npm run build
```

### Publishing

Once you've built the package, you can publish it to npm:

```bash
npm publish
```

## License

[]()
