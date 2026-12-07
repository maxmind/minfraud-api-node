CHANGELOG
=========

9.3.0 (unreleased)
------------------

* Deprecated the `isHighRisk` property on `response.shippingAddress`. The
  minFraud web service is removing the `shipping_address.is_high_risk` field
  from its responses. The property will be removed in 10.0.0.
* Deprecated the `ipAddress` property on `TransactionReport`. An IP address
  does not reliably identify a transaction, because IP addresses are shared
  and change. Use `transactionId`, `minfraudId`, or `maxmindId` instead. The
  property will be removed in 10.0.0.
* The `TransactionReport` constructor now treats an empty `ipAddress` as
  absent, so the report does not send an empty `ip_address` to the web
  service.
* Updated the documentation for the email and phone verification inputs. Set
  `wasVerificationSuccessful` and `phoneWasVerificationSuccessful` to `true`
  if your system considers the email address or phone number verified as of
  the time of the event. Set them to `false` if it is not verified, for
  example if its only verification is pending or failed. If your system does
  not track verification, leave them unset. Set a verification time only when
  the value is `true`.
* Exported the request property types from the package root: `AccountProps`,
  `CreditCardProps`, `DeviceProps`, `EmailProps`, `EventProps`,
  `LocationProps`, `OrderProps`, `PaymentProps`, `ShippingProps`,
  `ShoppingCartItemProps`, `TransactionProps`, and `TransactionReportProps`.
  The API documentation now shows the descriptions of the request properties
  that inherit them from these types.
* The package now keeps the documentation comments in its type declarations,
  so editors show them.

9.2.1 (2026-11-18)
------------------

* No library code changes. The 9.2.0 release workflow failed before it
  published to npm, so npm has no 9.2.0. This release publishes the same code.
  The only package change is in `devEngines`, which applies to development of
  this package, not to projects that install it.

9.2.0 (2026-11-18)
------------------

* Added the inputs `/billing/phone_verification_method`,
  `/billing/phone_was_verification_successful`,
  `/billing/phone_verification_time`,
  `/shipping/phone_verification_method`,
  `/shipping/phone_was_verification_successful`, and
  `/shipping/phone_verification_time`. They describe the most recent
  verification of the billing or shipping phone number. You may provide them
  by providing `phoneVerificationMethod`, `phoneWasVerificationSuccessful`,
  and `phoneVerificationTime` to `Billing` or `Shipping`. The
  `PhoneVerificationMethod` enum lists the valid methods.
* Added the inputs `/email/verification_time` and
  `/email/was_verification_successful`. They describe the most recent
  verification of the email address. You may provide them by providing
  `verificationTime` and `wasVerificationSuccessful` to `Email`.
* `Event` now throws an `ArgumentError` if `time` is not a valid `Date`.
  Before, the client sent an invalid `Date` as `null` and did not report an
  error.
* Added `maxmind` as a direct dependency. The `IpAddressWebRecord` type extends
  `CityResponse` from that package, so it is part of this package's published
  type surface. It was previously resolved only as a transitive dependency of
  `@maxmind/geoip2-node`, which broke type checking for users of package
  managers that do not flatten `node_modules`, such as pnpm.
* Added `Ryft` to the `Processor` enum.

9.1.0 (2026-07-21)
------------------

* A new `residential` property has been added to the `anonymizer` object on
  `IpAddress`. This contains residential proxy data for the network and is
  available from the minFraud Insights and Factors web services only. It may
  be populated even when no other `anonymizer` properties are set. The
  `residential` object includes the following properties:
  * `confidence`: A score (1-99) representing MaxMind's confidence that the
    network is part of an actively used residential proxy
  * `networkLastSeen`: The last day (YYYY-MM-DD) the network was sighted in
    our analysis of residential proxies
  * `providerName`: The name of the residential proxy provider associated
    with the network

9.0.0 (2026-06-29)
------------------

* **Breaking** Dropped support for Node.js 18 and 20. The minimum supported version is
  now 22.
* **Breaking** Dropped commonjs support. The package is now only available as an ES module.
* **Breaking** Errors from the web service client are now thrown as
  `WebServiceError` instances, which extend `Error`, rather than as plain
  objects. The `code`, `error`, `status`, and `url` properties are preserved,
  so existing field access continues to work, but the thrown value is now an
  `Error`. The original error is now preserved as the standard `cause`
  property (for example, the network error behind a `FETCH_ERROR`). The
  `WebServiceError` and `ArgumentError` classes and the `WebServiceClientError`
  type are now exported from the package.
* **Breaking** The `WebServiceClient` constructor now takes an options object as
  its third argument (`{ timeout, host, fetcher }`) instead of positional
  `timeout` and `host` arguments. For backward compatibility a number may still
  be passed and is treated as the `timeout`; callers that passed `host`
  positionally must change to `{ host }`, and passing a fourth positional
  argument now throws an `ArgumentError` rather than being silently ignored. The
  new `fetcher` option accepts a custom `fetch` implementation, useful for
  routing requests through a proxy or custom dispatcher, or for testing. The
  `WebServiceClientOptions` type is exported from the package.
* The `code` property on `WebServiceError` and the `WebServiceClientError`
  interface is now typed as `WebServiceErrorCode`
  (`ClientErrorCode | (string & {})`) instead of `string`, providing
  autocompletion for the client-generated codes while still accepting any code
  returned by the web service. The `ClientErrorCode` and `WebServiceErrorCode`
  types are exported from the package.
* `ArgumentError` now accepts an optional `cause` and forwards it to `Error`.
* `customInputs` on `Transaction` may now be provided as a plain object mapping
  keys to values, in addition to an array of `CustomInput` instances.
* Removed the `validator` dependency. Email and domain validation now use
  built-in regex helpers, and the order referrer URI is validated with the
  `URL` constructor (restricted to `http`/`https`). Validation of a few
  uncommon email edge cases may differ slightly.
* Fixed a bug where serializing a `Transaction` (e.g. when sending a request)
  mutated the `Billing`, `Shipping`, `CreditCard`, and `Order` objects passed
  to it.
* Added the input `/device/tracking_token`. This is the token generated by
  the [Device Tracking Add-on](https://dev.maxmind.com/minfraud/track-devices)
  for explicit device linking. You may provide this by providing
  `trackingToken` to `Device`.
* Added `FatZebra` to the `Processor` enum.
* Added `CLEAR` to the `Tag` enum for use with the Report Transaction API.

8.3.0 (2026-01-20)
------------------

* Added `Banquest`, `SummitPayments`, and `Yaadpay` to the `Processor` enum.
* Added `anonymizer` property to the `IpAddress` interface. This contains
  information about whether the IP address is an anonymous network, including
  confidence score, VPN provider name, and various anonymizer type flags.

8.2.1 (2025-11-25)
------------------

* First release via Trusted Publishing.

8.2.0 (2025-11-20)
------------------

* Added `Securepay` to the `Processor` enum.
* Added `CreditApplication`, `FundTransfer`, and `SimSwap` to the `EventType`
  enum.
* Added the input `/event/party`. This is the party submitting the
  transaction. You may provide this by providing `party` to `Event`.
* Added the input `/payment/method`. This is the payment method associated
  with the transaction. You may provide this by providing `method` to
  `Payment`.
* Added new `response.email.domain` outputs:
  * `classification` - The domain type (business, education, government,
    isp_email).
  * `risk` - A risk score from 0.01 to 99 associated with the email domain.
  * `volume` - Activity level for the domain across the minFraud network,
    expressed in sightings per million.
* Added new `response.email.domain.visit` outputs for low-volume domains:
  * `status` - Domain status from automated visit (live, dns_error,
    network_error, http_error, parked, pre_development).
  * `lastVisitedOn` - The date the automated visit was completed.
  * `hasRedirect` - Whether the domain redirects to another URL.
* Added the `status` property to `WebServiceClientError`. This property
  contains the HTTP status code when the error is the result of an HTTP
  response error. Network errors (timeouts, fetch errors) will not have a
  status code.
* Updated `@maxmind/geoip2-node` to 6.3.0, which includes new anonymizer
  and IP risk outputs.

8.1.0 (2025-05-23)
------------------

* Added support for the `/billing_phone/matches_postal` and
  `/shipping_phone/matches_postal` outputs. These are available as the
  `matchesPostal` attributes on `response.billingPhone` and
  `response.shippingPhone`.
* Added `Cryptomus` to the `Processor` enum.

8.0.0 (2025-02-10)
------------------

* **Breaking** Internal webservice calls now use Node's built-in `fetch` instead of `http`.  This
  will affect users who are on unsupported versions of Node, specifically Node 17 and below.
* Two new error codes have been added: `NETWORK_TIMEOUT` and `FETCH_ERROR`, second of which is returned
  when there's a `fetch` related error that could not be handled by other errors.
* The minFraud Factors subscores have been deprecated. They will be removed
  in March 2025. Please see [our release notes](https://dev.maxmind.com/minfraud/release-notes/2024/#deprecation-of-risk-factor-scoressubscores)
  for more information.
* Added `Epayco` to the `Processor` enum.

7.1.0-beta.1 (2024-09-06)
-------------------------

* Added support for the new risk reasons outputs in minFraud Factors. The risk
  reasons output codes and reasons are currently in beta and are subject to
  change. We recommend that you use these beta outputs with caution and avoid
  relying on them for critical applications.

7.0.0 (2024-07-08)
------------------

* **Breaking** Updated `TransactionReport` to make the `ipAddress` parameter
  optional. Now the `tag` and at least one of the following parameters must be
  supplied: `ipAddress`, `maxmindId`, `minfraudId`, `transactionId`.
* Added `billingPhone` and `shippingPhone` properties to the minFraud Insights
  and Factors response models. These contain objects with information about
  the respective phone numbers. Please see [our developer
  site](https://dev.maxmind.com/minfraud/api-documentation/responses/) for
  more information.
* Added `Payconex` to the `Processor` enum.

6.1.0 (2024-04-16)
------------------

* Added `PxpFinancial` and `Trustpay` to the `Processor` enum.
* Equivalent domain names are now normalized when `hashAddress` is used.
  For example, `googlemail.com` will become `gmail.com`.
* Periods are now removed from `gmail.com` email address local parts when
  `hashAddress` is used. For example, `f.o.o@gmail.com` will become
  `foo@gmail.com`.
* Fastmail alias subdomain email addresses are now normalized when
  `hashAddress` is used. For example, `alias@user.fastmail.com` will become
  `user@fastmail.com`.
* Additional `yahoo.com` email addresses now have aliases removed from
  their local part when `hashAddress` is used. For example,
  `foo-bar@yahoo.com` will become `foo@yahoo.com` for additional
  `yahoo.com` domains.
* Duplicate `.com`s are now removed from email domain names when
  `hashAddress` is used. For example, `example.com.com` will become
  `example.com`.
* Certain TLD typos are now normalized when `hashAddress` is used. For
  example, `example.comcom` will become `example.com`.
* Additional `gmail.com` domain names with leading digits are now
  normalized when `hashAddress` is used. For example, `100gmail.com` will
  become `gmail.com`.
* Additional `gmail.com` typos are now normalized when `hashAddress` is
  used. For example, `gmali.com` will become `gmail.com`.
* When `hashAddress` is used, the domain part of an email address is now
  normalized to NFC.
* When `hashAddress` is used, the local part of an email address is now
  normalized to NFC.

6.0.0 (2023-12-05)
------------------

* **Breaking** Drop Node 16 support
* Add `host` parameter to `Client` constructor to allow for use of the
  Sandbox environment.
* Updated `@maxmind/geoip2-node` to version that includes the `isAnycast`
  attribute on `response.ipAddress.traits`. This attribute is `true` if the
  IP address belongs to an [anycast
  network](https://en.wikipedia.org/wiki/Anycast). This is available in
  minFraud Insights and Factors.

5.0.0 (2023-05-16)
------------------

* Drop Node 14 support

4.7.0 (2023-02-21)
------------------

* Added `GooglePay` to the `Processor` enum.
* Added `Placetopay` to the `Processor` enum.
* Set minimum version of GeoIP2-node to v3.5.0.
* Remove camelcase-keys dependency.

4.6.0 (2022-08-31)
------------------

* Added `ShopifyPayments` to the `Processor` enum.
* Fix `creditCard.was3DSecureSuccessful` snakecase conversion.

4.5.0 (2022-03-28)
------------------

* Added the input `/credit_card/country`. This is the country where the
  issuer of the card is located. This may be passed instead of the
  `/credit_card/issuer_id_number` if you do not wish to pass partial
  account numbers or if your payment processor does not provide them. You
  may provide this by providing `country` to `CreditCard`.

4.4.0 (2022-01-25)
------------------

* Added the following new values to the `Processor` enum:
  * `Boacompra`
  * `Boku`
  * `Coregateway`
  * `Fiserv`
  * `Neopay`
  * `Neosurf`
  * `Openbucks`
  * `Paysera`
  * `Payvision`
  * `Trustly`
  * `Windcave`
* Updated dependencies.
* Added mobile country code (MCC) and mobile network code (MNC) to minFraud
  Insights and Factors responses. These are available at
  `response.ipAddress.traits.mobileCountryCode` and
  `response.ipAddress.traits.mobileNetworkCode`. We expect this data to be
  available by late January, 2022.
* `creditCard.last4digits` has been deprecated in favor of `creditCard.lastDigits`
   and will be removed in a future release. `lastDigits`/`last4digits` also now
   supports two digit values in addition to the previous four digit values.
* Eight digit `creditCard.issuerIdNumber` inputs are now supported in addition to
  the previously accepted six digit `issuerIdNumber`. In most cases, you should
  send the last four digits for `creditCard.lastDigits`. If you send a
  `issuerIdNumber` that contains an eight digit IIN, and if the credit card brand
  is not one of the following, you should send the last two digits for
  `lastDigits`:
  * `Discover`
  * `JCB`
  * `Mastercard`
  * `UnionPay`
  * `Visa`

4.3.0 (2021-08-31)
------------------

* Added support for the new `test` disposition action.
* Added support for the `/disposition/rule_label` output in Score, Insights and
  Factors. This is available at `response.disposition.ruleLabel()`, and is the
  label of the custom rule that was triggered by the transaction.
* Added support for the `/credit_card/was_3d_secure_successful` input in Score,
  Insights and Factors. The input should indicate whether or not the outcome of
  3D-Secure verification (e.g. Safekey, SecureCode, Verified by Visa) was
  successful. `true` if customer verification was successful, or `false` if the
  customer failed verification. If 3-D Secure verification was not used, was
  unavailable, or resulted in another outcome other than success or failure, do
  not include this field. Use the `was3DSecureSuccessful` property in a call to
  `new minFraud.CreditCard()` to set it.

4.2.0 (2021-08-18)
------------------

* Upgrade yarn modules

4.1.0 (2021-07-09)
------------------

* Add `Datacap` to the `Processor` enum.
* Upgrade yarn modules

4.0.1 (2021-06-29)
------------------

* Fix: IP address response is optional. [Issue 515](https://github.com/maxmind/minfraud-api-node/issues/515)

4.0.0 (2021-06-21)
------------------

* **Breaking** Drop Node 10 support
* Upgrade yarn dependencies

3.4.0 (2021-04-13)
------------------

* Add the following new values to the `Processor` enum:
  * `Cardknox`
  * `Creditguard`
  * `Credorax`
  * `Dlocal`
  * `Onpay`
  * `Safecharge`
* Upgrade yarn dependencies
* Update `@maxmind/geoip2-node`. The `staticIpScore` property was
  incorrectly spelled `staticIPScore`. This is now fixed.

3.3.0 (2020-03-17)
------------------

* Upgrade yarn dependencies

3.2.0 (2020-02-16)
------------------

* Upgrade yarn dependencies

3.1.0 (2021-02-02)
------------------

* Added support for the IP address risk reasons in the minFraud Insights and
  Factors responses. This is available at `response.ipAddress.riskReasons`.
* Upgraded yarn dependencies

3.0.0 (2021-01-19)
------------------

* Added `ApplePay` and `ApsPayments` to the `Processor` enum.
* Added additional normalizing of the email address when it is sent as an
  MD5 hash instead of plain text.
* Upgrade yarn dependencies

### Breaking change

The email address field is now sent to the web service in plain text unless
you enable the new `hashAddress` option on `EmailProps`. Enabling this
option sends the MD5 hash of the address to the web service instead.
Previously the address was always sent as an MD5 hash. The new default
behavior matches that of other official minFraud API clients. Note the
email domain is always sent in plain text.

2.1.0 (2021-01-11)
------------------

* Upgrade yarn dependencies

2.0.0 (2020-11-09)
------------------

### Breaking change
`country` and `location` insights values return undefined instead of {} when empty.

1.10.0 (2020-10-14)
------------------

* Added `Tsys` to the `Processor` enum.
* The device IP address is no longer a required input.

1.9.0 (2020-09-30)
------------------

* Update `@maxmind/geoip2-node` to a version that supports
  `response.ipAddress.traits.isResidentialProxy`.

1.8.0 (2020-07-17)
------------------

* Add the following new values to the `Processor` enum:
  * `Cashfree`
  * `FirstAtlanticCommerce`
  * `Komoju`
  * `Paytm`
  * `Razorpay`
  * `Systempay`
* Add `device`, `emailLocalPart`, and `shippingAddress` to subscores

1.7.0 (2020-06-16)
------------------

* Added support for the Report Transaction API.
* Added documentation to response and request parameters

1.6.0 (2020-04-06)
------------------

* Added support for the new credit card output `/credit_card/is_business`.
  This indicates whether the card is a business card. It may be accessed via
  `response.creditCard.isBusiness` on the minFraud Insights and Factors
  response objects.

1.5.0 (2020-03-26)
------------------

* Add support for the `/email/domain/first_seen` output. This may be
  accessed via `response.email.domain.firstSeen` on the minFraud Insights
  and Factors objects.
* Add the following new values to the `Processor` enum:
  * `Cardpay`
  * `Epx`

1.4.0 (2020-02-21)
------------------

* Add support for the `/email/is_disposable` output.
* Upgrade yarn dependencies

1.3.0 (2020-01-09)
------------------

* **Drop support for Node 8.**
* Add the following new values to the `Processor` enum:
  * `Cetelem`
  * `Ecommpay`
  * `G2aPay`
  * `Mercanet`
* Upgrade yarn dependencies

1.2.0 (2019-09-24)
-----------------

* Add the following new values to the `Processor` enum:
  * `Affirm`
  * `Interac`

1.0.0 (2019-08-22)
-----------------

* Point package.json's main to dist/src/index.js

0.2.0 (2019-06-26)
------------------

* Add the following new values to the `Processor` enum:
  * `Afterpay`
  * `Dotpay`
  * `Klarna`
  * `Paysafecard`

0.1.2 (2019-06-18)
------------------

* Fix user-agent header in request

0.1.1 (2019-06-13)
------------------

* Fix Insights and Factors response

0.1.0 (2019-06-13)
------------------

* Initial release.
