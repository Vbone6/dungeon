const BASE_URL = 'https://ddragon.leagueoflegends.com/cdn';

export async function getLatestVersion() {
  const response = await fetch('https://ddragon.leagueoflegends.com/api/versions.json');
  const versions = await response.json();
  return versions[0];
}

export async function getChampions() {
  const version = await getLatestVersion();
  const response = await fetch(`${BASE_URL}/${version}/data/en_US/champion.json`);
  const data = await response.json();
  return data.data;
}

export async function getChampionDetail(id: string) {
  const version = await getLatestVersion();
  const response = await fetch(`${BASE_URL}/${version}/data/en_US/champion/${id}.json`);
  const data = await response.json();
  return data.data[id];
}

export async function getItems() {
  const version = await getLatestVersion();
  const response = await fetch(`${BASE_URL}/${version}/data/en_US/item.json`);
  const data = await response.json();
  return data.data;
}
