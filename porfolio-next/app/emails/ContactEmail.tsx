import {
  Html,
  Head,
  Body,
  Container,
  Heading,
  Text,
  Hr,
} from "@react-email/components";

interface Props {
  nombre: string;
  email: string;
  mensaje: string;
}

export default function ContactEmail({
  nombre,
  email,
  mensaje,
}: Props) {
  return (
    <Html>
      <Head />

      <Body
        style={{
          backgroundColor: "#f5f5f5",
          fontFamily: "Arial, sans-serif",
          padding: "20px",
        }}
      >
        <Container
          style={{
            backgroundColor: "#ffffff",
            padding: "30px",
            borderRadius: "10px",
          }}
        >
          <Heading>
            Nuevo mensaje desde el portfolio
          </Heading>

          <Hr />

          <Text>
            <strong>Nombre:</strong> {nombre}
          </Text>

          <Text>
            <strong>Email:</strong> {email}
          </Text>

          <Text>
            <strong>Mensaje:</strong>
          </Text>

          <Text>{mensaje}</Text>
        </Container>
      </Body>
    </Html>
  );
}