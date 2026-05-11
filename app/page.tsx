export default function UpLarSite() {
  return (
    <div className="min-h-screen bg-[#f8f5ef] text-[#0c1b33] font-serif">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center min-h-screen px-6 md:px-12 py-16 gap-10">
          <div>
            <div className="inline-block border border-[#c8a45d] text-[#c8a45d] px-4 py-1 rounded-full text-sm tracking-[0.2em] uppercase mb-6">
              Brasília e Região
            </div>

            <h1 className="text-6xl md:text-8xl leading-none mb-6 font-light">
              Up<span className="text-[#c8a45d]">Lar</span>
            </h1>

            <p className="text-2xl tracking-[0.3em] uppercase mb-8 text-[#23314f]">
              Limpeza Premium
            </p>

            <p className="text-xl md:text-2xl leading-relaxed text-[#3a4660] max-w-xl mb-10 italic">
              Seu imóvel impecável, pronto para o próximo passo.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-10 text-sm uppercase tracking-wide">
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee5d4]">
                ✨ Limpeza profissional
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee5d4]">
                🗓️ Atendimento aos finais de semana
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee5d4]">
                🔒 Discrição e confiança
              </div>
              <div className="bg-white p-5 rounded-3xl shadow-sm border border-[#eee5d4]">
                🏡 Ideal para imóveis vazios
              </div>
            </div>

            <a
              href="https://wa.me/5561991367166"
              className="inline-flex items-center gap-3 bg-[#0c1b33] hover:bg-[#152544] transition-all text-white px-8 py-5 rounded-2xl text-lg shadow-xl"
            >
              <span className="text-2xl">📲</span>
              Agende sua limpeza
            </a>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1484154218962-a197022b5858?q=80&w=1200&auto=format&fit=crop"
              alt="Apartamento sofisticado"
              className="rounded-[40px] shadow-2xl object-cover h-[750px] w-full"
            />

            <div className="absolute -bottom-6 -left-6 bg-[#0c1b33] text-white p-6 rounded-3xl shadow-2xl max-w-xs border border-[#c8a45d]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#c8a45d] mb-2">
                Atendimento Premium
              </p>
              <p className="text-lg leading-relaxed">
                Limpeza para imóveis prontos para venda, locação ou visitação.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="bg-[#0c1b33] text-white py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="uppercase tracking-[0.3em] text-[#c8a45d] mb-4 text-sm">
              Serviços
            </p>
            <h2 className="text-5xl font-light mb-6">
              Limpeza de imóveis vazios
            </h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Atendimento discreto, profissional e cuidadoso para imóveis residenciais e de alto padrão.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Pós-mudança',
              'Entrega de aluguel',
              'Pós-obra leve',
              'Preparação para visitação',
            ].map((item) => (
              <div
                key={item}
                className="bg-[#132544] rounded-3xl p-8 border border-[#23314f] hover:border-[#c8a45d] transition-all"
              >
                <div className="text-4xl mb-6">✨</div>
                <h3 className="text-2xl mb-4 font-light">{item}</h3>
                <p className="text-gray-300 leading-relaxed">
                  Serviço executado com atenção aos detalhes e padrão elevado.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PREÇOS */}
      <section className="py-24 px-6 md:px-12 bg-[#f4efe5]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <p className="uppercase tracking-[0.3em] text-[#c8a45d] mb-4 text-sm">
              Valores
            </p>
            <h2 className="text-5xl font-light">
              Tabela de preços
            </h2>
          </div>

          <div className="bg-white rounded-[40px] overflow-hidden shadow-2xl border border-[#eadfc7]">
            {[
              ['Kitnet / Studio', 'R$ 180'],
              ['Apartamento 1 quarto', 'R$ 250'],
              ['Apartamento 2 quartos', 'R$ 350'],
              ['Apartamento 3 quartos', 'R$ 450'],
              ['Pós-obra leve', 'R$ 400'],
            ].map(([name, price], index) => (
              <div
                key={name}
                className={`flex items-center justify-between px-8 py-6 ${
                  index !== 4 ? 'border-b border-[#eee5d4]' : ''
                }`}
              >
                <div>
                  <h3 className="text-2xl font-light">{name}</h3>
                  <p className="text-[#6a7488] mt-1">
                    Valores sujeitos ao tamanho e nível de sujeira.
                  </p>
                </div>

                <div className="text-3xl text-[#c8a45d] font-light">
                  {price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 md:px-12">
        <div className="max-w-5xl mx-auto bg-[#0c1b33] rounded-[50px] p-12 md:p-16 text-center text-white shadow-2xl border border-[#c8a45d]">
          <p className="uppercase tracking-[0.3em] text-[#c8a45d] mb-6 text-sm">
            Atendimento em Brasília e Região
          </p>

          <h2 className="text-5xl md:text-6xl font-light leading-tight mb-8">
            Seu imóvel pronto para impressionar.
          </h2>

          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Solicite seu orçamento e tenha um imóvel impecável para venda, aluguel ou visitação.
          </p>

          <a
            href="https://wa.me/5561991367166"
            className="inline-flex items-center gap-3 bg-[#c8a45d] hover:scale-105 transition-all text-[#0c1b33] font-medium px-10 py-5 rounded-2xl text-xl shadow-2xl"
          >
            📲 Falar no WhatsApp
          </a>
        </div>
      </section>
    </div>
  )
}
