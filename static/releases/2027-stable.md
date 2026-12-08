## Stable version release 2027

A new stable version of the ETM has been released: `#2027-stable`. A stable version is a frozen copy of the model that is no longer subjected to model changes. Model inputs and results remain stable, which makes it suitable for scenarios that are used for reporting or that must remain reproducible. Switching between model versions can be done on the top left corner when navigating to the <a href="https://energytransitionmodel.com" target="_blank">ETM</a>.

<div style="text-align: center;">
  <img src="/img/releases/stable_version_2027_stable.png" width="400" />
</div>

* **Refresh API token**: when using the API to create or update scenarios on `#2027-stable`, a new personal access token should be created in <a href="https://my.energytransitionmodel.com/identity/tokens" target="_blank">MyETM</a>.
* **Copying scenarios**: since the state of the model is currently still the same for `#latest` and `#2027-stable`, it is still possible to copy scenarios from `#latest` to `#2027-stable` using <a href="https://docs.energytransitionmodel.com/main/PyETM/introduction" target="_blank">PyETM</a>.
* More information on the different model versions can be found in the <a href="https://docs.energytransitionmodel.com/main/user_manual/model-versions" target="_blank">documentation</a>.
