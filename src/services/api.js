const BASE_URL = 'https://api.inaturalist.org/v1';

// Grupos taxonômicos disponíveis para filtro na tela inicial
export const GRUPOS_FAUNA = [
  { id: '', label: 'Todos' },
  { id: '3', label: 'Aves' },
  { id: '40151', label: 'Mamíferos' },
  { id: '26036', label: 'Répteis' },
  { id: '20978', label: 'Anfíbios' },
];

// Remove tags HTML de resumos vindos da Wikipedia via iNaturalist
function limparHtml(texto) {
  if (!texto || typeof texto !== 'string') return '';
  return texto.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
}

// Normaliza um objeto taxon da API para o formato padrão do aplicativo
function normalizarEspecie(item) {
  const taxon = item?.taxon ?? item;
  if (!taxon?.id) return null;

  return {
    id: String(taxon.id),
    nome:
      taxon.preferred_common_name ||
      taxon.english_common_name ||
      taxon.name ||
      'Espécie sem nome',
    nomeCientifico: taxon.name || '',
    foto: taxon.default_photo?.medium_url || taxon.default_photo?.url || null,
    grupo: taxon.iconic_taxon_name || '',
    origem: 'api',
  };
}

// Executa requisição JSON com tratamento defensivo de erro de rede e AbortSignal
async function requisitarJson(url, signal) {
  let resposta;
  try {
    resposta = await fetch(url, { signal });
  } catch (error) {
    if (error?.name === 'AbortError') {
      throw error;
    }
    throw new Error('Sem conexão com a API. Verifique sua internet e tente novamente.');
  }

  if (!resposta.ok) {
    throw new Error(`Erro ao consultar a API (código ${resposta.status}).`);
  }

  return resposta.json();
}

// Lista espécies brasileiras ou busca por termo e grupo taxonômico
export async function listarEspecies({ termo = '', grupo = '' } = {}, signal) {
  const termoLimpo = termo.trim();
  const params = new URLSearchParams({
    locale: 'pt-BR',
    per_page: '20',
  });

  if (grupo) {
    params.append('taxon_id', String(grupo));
  }

  let endpoint;
  if (termoLimpo) {
    params.append('q', termoLimpo);
    endpoint = `${BASE_URL}/taxa?${params.toString()}`;
  } else {
    params.append('place_id', '6878');
    endpoint = `${BASE_URL}/observations/species_counts?${params.toString()}`;
  }

  const dados = await requisitarJson(endpoint, signal);
  const lista = Array.isArray(dados?.results) ? dados.results : [];
  return lista.map(normalizarEspecie).filter(Boolean);
}

// Busca detalhes completos de uma espécie pelo ID na API iNaturalist
export async function obterEspecie(id, signal) {
  const url = `${BASE_URL}/taxa/${encodeURIComponent(id)}?locale=pt-BR`;
  const dados = await requisitarJson(url, signal);
  const taxon = dados?.results?.[0];

  if (!taxon) {
    throw new Error('Espécie não encontrada na API.');
  }

  const base = normalizarEspecie(taxon);
  const resumo = limparHtml(taxon.wikipedia_summary);

  return {
    ...base,
    descricao: resumo || 'Descrição detalhada indisponível para esta espécie.',
    observacoes: taxon.observations_count ?? null,
  };
}
