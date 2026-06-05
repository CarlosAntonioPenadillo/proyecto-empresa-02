import PageTransition from "@/components/PageTransition";
import InputValidationDemo from "@/components/InputValidationDemo";

const ValidationPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <InputValidationDemo />
      </div>
    </PageTransition>
  );
};

export default ValidationPage;
