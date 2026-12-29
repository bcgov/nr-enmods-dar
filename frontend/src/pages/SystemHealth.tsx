import { jwtDecode } from "jwt-decode";
import UserService from "@/service/user-service";
import SystemHealthView from "@/components/SystemHealthView";

export default function SystemHealth() {
  // Determine whether the authenticated user is an administrator
  const token = UserService.getToken();

  let isSupportUser = false;

  if (token) {
    const decoded = jwtDecode<{ client_roles?: string[] }>(
      token.toString()
    );

    isSupportUser =
      decoded.client_roles?.includes("Enmods Admin") ?? false;
  }

  return <SystemHealthView isSupportUser={isSupportUser} />;
}