<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>{{ .Site.Title }}</title>
  <style>
    body { font-family: system-ui, sans-serif; line-height: 1.6; max-width: 720px; margin: 40px auto; padding: 0 20px; color: #222; }
    h1, h2 { color: #111; }
  </style>
</head>
<body>
  <header>
    <h1>{{ .Site.Title }}</h1>
    <p><em>{{ .Site.Params.description }}</em></p>
  </header>
  <hr>
  <main>
    {{ .Content }}
  </main>
</body>
</html>
