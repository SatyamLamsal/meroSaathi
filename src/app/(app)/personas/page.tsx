import { personas } from '@/lib/personas';
import PersonaCard from '@/components/personas/persona-card';
import CustomPersonas from '@/components/personas/custom-personas';

export default function PersonasPage() {
  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold font-headline text-foreground">
          Choose Your Companion
        </h1>
        <p className="text-lg text-muted-foreground mt-2">
          Each persona offers a unique journey. Who will you connect with?
        </p>
      </header>
      <div className="mb-8">
        <CustomPersonas />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {personas.map((persona) => (
          <PersonaCard key={persona.id} persona={persona} />
        ))}
      </div>
    </div>
  );
}
