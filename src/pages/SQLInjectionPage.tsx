import PageTransition from "@/components/PageTransition";
import SQLInjectionDemo from "@/components/SQLInjectionDemo";

const SQLInjectionPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <SQLInjectionDemo />
      </div>
    </PageTransition>
  );
};

export default SQLInjectionPage;
