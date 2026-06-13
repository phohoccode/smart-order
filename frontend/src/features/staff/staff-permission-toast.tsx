"use client";

import { useEffect } from "react";
import { appToast } from "@/lib/toast";

export function StaffPermissionToast() {
  useEffect(() => {
    appToast.success(
      "Cập nhật quyền nhân viên thành công.",
      "Nhân viên cần đăng nhập lại để áp dụng quyền mới.",
    );
  }, []);

  return null;
}
