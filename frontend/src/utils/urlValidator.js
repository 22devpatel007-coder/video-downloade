function handleFetch() {
  const trimmed = url.trim();
  if (!trimmed) {
    setInputError('Please paste a URL first.');
    return;
  }
  if (!isValidUrl(trimmed)) {
    setInputError('Please enter a valid URL.');
    return;
  }
  infoMutation.mutate(trimmed);
}