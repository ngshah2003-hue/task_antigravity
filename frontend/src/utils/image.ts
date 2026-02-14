const fetchImage = async (url: string): Promise<string> => {
  const myHeaders = new Headers();
  myHeaders.append('Referer', 'localhost');

  const requestOptions: RequestInit = {
    method: 'GET',
    headers: myHeaders,
    redirect: 'follow',
  };

  let data = '';

  try {
    const response = await fetch(url, requestOptions);
    data = await response.text();
  } catch (error) {
    console.error('Fetch image error:', error);
  }

  console.log(data);
  return data;
};

export default fetchImage;
