use super::login_redirect_uri;

const CLIENT: &str = "http://localhost:5173/";
const SERVER: &str = "https://tms-portal.savanna.tacc.cloud/";

#[test]
fn the_requested_redirect_uri_comes_first() {
    assert_eq!(login_redirect_uri(Some(CLIENT), Some(SERVER)), Some(CLIENT));
    assert_eq!(login_redirect_uri(Some(CLIENT), None), Some(CLIENT));
}

#[test]
fn without_a_requested_redirect_uri_the_servers_is_used() {
    assert_eq!(login_redirect_uri(None, Some(SERVER)), Some(SERVER));
    // a blank redirect_uri (e.g. "/login?redirect_uri=") counts as not given
    assert_eq!(login_redirect_uri(Some(""), Some(SERVER)), Some(SERVER));
    assert_eq!(login_redirect_uri(Some("  "), Some(SERVER)), Some(SERVER));
}

#[test]
fn without_either_the_login_cant_start() {
    assert_eq!(login_redirect_uri(None, None), None);
    assert_eq!(login_redirect_uri(Some(""), Some("")), None);
}
