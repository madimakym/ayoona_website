import Sidebar from "@components/dashboard/sidebar";
import { Suspense } from "react";
import Loading from "../loading";
import DashboardAuthWrapper from "@components/dashboard/dashboard-auth-wrapper";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <DashboardAuthWrapper>
      <section>
        <div className="container  ">
          <div className="grid grid-cols-5 gap-6 mt-10">
            <Sidebar />
            <div className="col-span-4 mb-100">
              <Suspense fallback={<Loading />}>
                {children}
              </Suspense> 
            </div>
          </div>
        </div>
      </section>
    </DashboardAuthWrapper>
  );
}
