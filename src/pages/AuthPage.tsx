import PageTransition from "@/components/PageTransition";
import AuthDemo from "@/components/AuthDemo";

const AuthPage = () => {
  return (
    <PageTransition>
      <div className="container mx-auto px-4 max-w-6xl py-12">
        <AuthDemo />
      </div>
    </PageTransition>
  );
};

export default AuthPage;
