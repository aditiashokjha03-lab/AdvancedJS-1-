function processCategories(categories) {
  const counts = categories.reduce((acc, category) => {
    acc[category] = (acc[category] || 0) + 1;
    return acc;
  }, {});

  return counts;
}

function sortedCategories(categories) {
  const counts = processCategories(categories);

  return Object.entries(counts) 
    .sort((a, b) => b[1] - a[1]) 
    .map(entry => entry[0]); 
}

const input = ["electronics", "clothing", "electronics", "toys", "clothing", "toys", "toys"];

console.log(processCategories(input));

console.log(sortedCategories(input));
