import { setClearOnReselect } from "longshot/items";
import permissions from "longshot/permissions";

function enable() {
  setClearOnReselect("weapon", true);
  setClearOnReselect("shield", true);
}

// The engine discards the old registrations and pending card on withdrawal.
// A later switch can withdraw a grant before its event reaches us.
permissions.changed.on(({ permission, granted }) => {
  if (permission === "state.write" && granted && permissions.has(permission)) enable();
});
enable();
