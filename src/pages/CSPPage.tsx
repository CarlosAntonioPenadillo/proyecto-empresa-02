import PageTransition from "@/components/PageTransition";
import CSPDemo from "@/components/CSPDemo";

const CSPPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <CSPDemo />
      </div>
    </PageTransition>
  );
};

export default CSPPage;
