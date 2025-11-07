"use client";

import { UseLoginDialog } from "./use-login-dialog";

export default function LoginBtn() {
  const { openDialog } = UseLoginDialog();

  return (
    <button className="btn px-6 text-white" onClick={openDialog}>
      Sign in
    </button>
  );
}
