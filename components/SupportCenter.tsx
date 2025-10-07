
import React from 'react';

const SupportCenter = () => {
  const emergencyContacts = [
    { name: 'Centro de Valorização da Vida (CVV)', phone: '188', website: 'https://www.cvv.org.br', description: 'Apoio emocional e prevenção do suicídio, disponível 24 horas por dia.' },
    { name: 'SAMU', phone: '192', description: 'Serviço de Atendimento Móvel de Urgência para emergências médicas.' },
  ];

  const usefulLinks = [
    { name: 'Mapa da Saúde Mental', url: 'https://mapasaudemental.com.br/', description: 'Encontre psicólogos e psiquiatras com atendimento social.' },
    { name: 'Zenklub', url: 'https://zenklub.com.br/', description: 'Plataforma de terapia online com diversos profissionais.' },
  ];
  
  const articles = [
      {title: 'Entendendo a Ansiedade', excerpt: 'Aprenda a reconhecer os sinais da ansiedade e estratégias para lidar com ela.'},
      {title: 'A Importância do Sono para a Saúde Mental', excerpt: 'Descubra como uma boa noite de sono pode impactar positivamente seu bem-estar.'},
      {title: 'Mindfulness para Iniciantes', excerpt: 'Passos simples para começar a praticar a atenção plena no seu dia a dia.'},
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div>
        <h1 className="text-4xl font-bold mb-4 text-slate-800 dark:text-slate-100">Central de Apoio</h1>
        <p className="text-lg text-slate-600 dark:text-slate-400">Recursos e contatos para ajudar em sua jornada de bem-estar.</p>
      </div>

      <Section title="Contatos de Emergência">
        <p className="mb-4 text-red-600 dark:text-red-400 font-semibold">Se você está em uma crise ou emergência, por favor, entre em contato com um desses serviços imediatamente.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {emergencyContacts.map(contact => (
            <div key={contact.name} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow">
              <h3 className="font-bold text-lg">{contact.name}</h3>
              <p className="text-2xl font-bold my-2 text-teal-500">{contact.phone}</p>
              <p className="text-sm text-slate-500 dark:text-slate-400">{contact.description}</p>
              {contact.website && <a href={contact.website} target="_blank" rel="noopener noreferrer" className="text-teal-500 hover:underline text-sm">Visitar site</a>}
            </div>
          ))}
        </div>
      </Section>
      
      <Section title="Conteúdos Educativos">
        <div className="space-y-4">
            {articles.map(article => (
                <div key={article.title} className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
                    <h3 className="font-bold text-lg text-teal-600 dark:text-teal-400">{article.title}</h3>
                    <p className="text-slate-600 dark:text-slate-300">{article.excerpt}</p>
                </div>
            ))}
        </div>
      </Section>

      <Section title="Links Úteis">
        <div className="space-y-4">
          {usefulLinks.map(link => (
            <a href={link.url} target="_blank" rel="noopener noreferrer" key={link.name} className="block bg-white dark:bg-slate-800 p-4 rounded-lg shadow hover:shadow-md transition-shadow">
              <h3 className="font-bold text-lg text-sky-600 dark:text-sky-400">{link.name}</h3>
              <p className="text-slate-600 dark:text-slate-300">{link.description}</p>
              <p className="text-sm text-slate-400 mt-1">{link.url}</p>
            </a>
          ))}
        </div>
      </Section>
    </div>
  );
};

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <section>
    <h2 className="text-2xl font-bold border-b-2 border-slate-200 dark:border-slate-700 pb-2 mb-4">{title}</h2>
    {children}
  </section>
);

export default SupportCenter;
