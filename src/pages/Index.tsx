import Header from "@/components/Header.jsx";
import RegistrationForm from "@/components/RegistrationForm.jsx";
import Footer from "@/components/Footer.jsx";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
