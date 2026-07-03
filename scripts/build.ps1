$ErrorActionPreference = "Stop"

$nodeBin = "C:\Users\xc\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin"
$env:Path = "$nodeBin;$env:Path"

& ".\node_modules\.bin\next.cmd" build
