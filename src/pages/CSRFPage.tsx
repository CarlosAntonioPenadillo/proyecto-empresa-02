import PageTransition from "@/components/PageTransition";
import CSRFDemo from "@/components/CSRFDemo";

const CSRFPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <CSRFDemo />
      </div>
    </PageTransition>
  );
};

export default CSRFPage;
