'use server'

export type FormState = {
  success: boolean;
  message: string;
}

export async function submitLead(prevState: FormState, formData: FormData): Promise<FormState> {
  // Simulate submission without backend
  const name = formData.get('name') as string;
  const whatsapp = formData.get('whatsapp') as string;
  const petType = formData.get('petType') as string;
  const symptom = formData.get('symptom') as string;

  if (!name || !whatsapp || !petType || !symptom) {
    return {
      success: false,
      message: "Por favor completa todos los campos."
    };
  }

  console.log(`Lead received (frontend only): ${name}, ${petType}, ${symptom}`);

  return {
    success: true,
    message: "Solicitud simulada. Gracias por contactarnos."
  };
}
