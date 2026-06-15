import { Button } from "@/components/ui/button";
import { ButtonGroupText } from "@/components/ui/button-group";
import Image from "next/image";

export default async function Home() {

  return (
   <div className =" flex flex-col items-center justify-center h-screen bg-gray-100">
    <Button>
      Get started now
    </Button>
   </div>
  );
}
