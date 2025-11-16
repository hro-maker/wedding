import { Container } from "@mui/material";
import { HeroCountdown } from "@/components/ui/HeroCountdown";
import { Schedule } from "@/components/ui/Schedule";
import { RsvpForm } from "@/components/ui/RsvpForm";

export default function WeddingPage() {
  const weddingDate = "2026-06-15T14:30:00";

  const events = [
    { title: "Փեսայի տուն", time: "10:30", address: "ք․ Երևան, Սվաճյան 60", mapUrl: "https://www.google.com/maps/?q=Երևան+Սվաճյան+60" },
    { title: "Հարսի տուն / Հյուրանոց", time: "11:30", address: "«Աղաբաբյանս» հյուրանոց, Երևան, Նազարբեկյան 25/5", mapUrl: "https://www.google.com/maps/?q=Երևան+Նազարբեկյան+25/5" },
    { title: "Պսակադրություն", time: "14:30", address: "Սաղմոսավանք, Արագածոտնի մարզ", mapUrl: "https://www.google.com/maps/?q=Արագածոտնի+Սաղմոսավանք" },
    { title: "Ապերիտիվ", time: "16:00", address: "«Աղաբաբյանս» ռեստորանային համալիր, Երևան, Նազարբեկյան 3/1", mapUrl: "https://www.google.com/maps/?q=Երևան+Նազարբեկյան+3/1" },
    { title: "Հարսանեկան հանդիսություն", time: "17:00", address: "Ռեստորան", mapUrl: "#" }
  ];

  return (
    <Container maxWidth="lg">
      <HeroCountdown targetDate={weddingDate} />
      <Schedule events={events} />
      <RsvpForm />
    </Container>
  );
}
