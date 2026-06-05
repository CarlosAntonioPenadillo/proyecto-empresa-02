import PageTransition from "@/components/PageTransition";
import HTTPSDemo from "@/components/HTTPSDemo";

const HTTPSPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <HTTPSDemo />
      </div>
    </PageTransition>
  );
};

export default HTTPSPage;
