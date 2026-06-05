import PageTransition from "@/components/PageTransition";
import XSSDemo from "@/components/XSSDemo";

const XSSPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <XSSDemo />
      </div>
    </PageTransition>
  );
};

export default XSSPage;
