import { isAdminAuthenticated } from "@/lib/auth";
import { getExperience, getProjects, getSocialLinks } from "@/lib/data";
import AdminLogin from "../components/AdminLogin";
import AdminPanel from "../components/AdminPanel";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const authed = await isAdminAuthenticated();

  if (!authed) {
    return (
      <div className="container-narrow section-pad py-16">
        <AdminLogin />
      </div>
    );
  }

  const [projectRows, experienceRows, socialRows] = await Promise.all([
    getProjects(),
    getExperience(),
    getSocialLinks(),
  ]);

  return (
    <div className="container-narrow section-pad py-12">
      <AdminPanel
        initialProjects={projectRows}
        initialExperience={experienceRows}
        initialSocial={socialRows}
      />
    </div>
  );
}
