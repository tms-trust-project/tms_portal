use serde::Deserialize;
use utoipa::{IntoParams, ToSchema};

#[derive(Debug, Deserialize, ToSchema)]
pub struct AuthorizeRequest {
    // where to go after the login; must be one of the tms client's allowed redirects.  A
    // web client built with REDIRECT_URI sends it; without it the server's REDIRECT_URI is
    // used (see login_redirect_uri).
    pub redirect_uri: Option<String>,
    pub client_return_uri: Option<String>,
    pub client_name: Option<String>,
    // the id of an institution from /institutions, to log in through its own identity
    // provider (the web client's institution picker sends it).  Required: a login without
    // one goes back to the sign in page with ?error=institution_required.
    pub institution: Option<String>,
}

// /logout/idp, which Globus's sign-out page links to: the institution (from the TMS token)
// whose own IdP sign-out page to go to
#[derive(Debug, Deserialize, IntoParams)]
#[into_params(parameter_in = Query)]
pub struct LogoutIdpRequest {
    pub institution: String,
}
