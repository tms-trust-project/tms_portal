use super::parse_login_redirect_uri;
use tms_shared::infra::db::build_database_url;

#[test]
fn an_unset_or_blank_redirect_uri_is_none() {
    assert_eq!(parse_login_redirect_uri(None).unwrap(), None);
    assert_eq!(parse_login_redirect_uri(Some("".into())).unwrap(), None);
    assert_eq!(parse_login_redirect_uri(Some("  ".into())).unwrap(), None);
}

#[test]
fn the_redirect_uri_is_kept_as_given() {
    // no trailing slash added: the allowed redirects are matched exactly
    assert_eq!(
        parse_login_redirect_uri(Some("http://localhost:8080".into())).unwrap(),
        Some("http://localhost:8080".into())
    );
    assert_eq!(
        parse_login_redirect_uri(Some(" https://tms-portal.savanna.tacc.cloud/ ".into())).unwrap(),
        Some("https://tms-portal.savanna.tacc.cloud/".into())
    );
}

#[test]
fn a_redirect_uri_that_isnt_an_absolute_http_url_is_an_error() {
    for value in ["localhost:8080", "/login", "undefined", "ftp://example.org/"] {
        let error = parse_login_redirect_uri(Some(value.into()))
            .unwrap_err()
            .to_string();
        assert!(error.starts_with("REDIRECT_URI must be an absolute http(s) url"), "{error}");
    }
}

#[test]
fn builds_the_postgres_url() {
    let url = build_database_url("tms", "secret", "localhost", "5432", "tms_db").unwrap();

    assert_eq!(url, "postgres://tms:secret@localhost:5432/tms_db");
}

#[test]
fn an_invalid_url_error_masks_the_password() {
    let error = build_database_url("tms", "s3cret-pw", "localhost", "not-a-port", "tms_db")
        .unwrap_err()
        .to_string();

    assert!(!error.contains("s3cret-pw"), "{error}");
    assert!(
        error.starts_with(
            "The database url postgres://tms:***@localhost:not-a-port/tms_db is not valid"
        ),
        "{error}"
    );
}
