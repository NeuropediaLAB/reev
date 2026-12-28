# Incidencia para GitHub Support — secretos en objetos cacheados

Abrir en: https://support.github.com/contact (categoría: *Repository / Remove data*)
Cuenta: xukrutdonut · Organización: NeuropediaLAB

## Texto para pegar (inglés)

```
Subject: Request to purge cached views of unreachable commits containing a leaked credential

Organization: NeuropediaLAB
Repository: NeuropediaLAB/reev (public fork of bihealth/reev)

A database password was committed by mistake to a deployment file in this fork and
its history. I have already:

  * rewritten the branch `neuropedia` with git-filter-repo, replacing the secret
    with a placeholder (current head serves 0 occurrences of it);
  * force-pushed the rewritten branch;
  * deleted the repository and re-created it from the clean mirror (repo id
    1444591512, created 2026-11-03T17:06Z), then re-forked bihealth/reev.

The old commits are no longer reachable from any ref and are not present in a
fresh clone, but they are still served through cached views, for example:

  https://github.com/NeuropediaLAB/reev/commit/788a1e9        (HTTP 200, renders the secret in the diff)
  https://github.com/NeuropediaLAB/reev/commit/788a1e9.patch  (HTTP 200, the secret is in the patch body)

Please purge these cached views / dereference and garbage-collect the unreachable
objects for these commit SHAs so the content cannot be downloaded any more.

Affected SHAs (all unreachable now):
  788a1e9  (deploy: absorber reev-deploy en el repositorio de código)
  01c13be  (Update: sync local deployment config)
  e9704d9  (Add 'deploy/' from commit f0646e6)

The credential has been rotated and is no longer valid, but it is still a
live-adjacent secret from other services, so removing the cached content matters.

Thank you.
```

## URLs a comprobar después de que soporte actúe

```
curl -s -o /dev/null -w '%{http_code}\n' https://github.com/NeuropediaLAB/reev/commit/788a1e9        # debe dar 404
curl -s -o /dev/null -w '%{http_code}\n' https://github.com/NeuropediaLAB/reev/commit/788a1e9.patch  # debe dar 404
curl -s https://github.com/NeuropediaLAB/reev/commit/788a1e9 | grep -c akelarre                      # debe dar 0
```

## Pendiente por mi parte (no lo puede hacer soporte)

- Cambiar la contraseña del sistema (`akelarre`) en Khazad-dum y en todos los hosts
  donde se use para sudo/SSH, porque estuvo pública desde julio de 2026 en
  repositorios públicos e indexados.
- Revisar si esa misma contraseña aparece en otros repos privados que quizá se
  publicaron en algún momento (genomic-stack, knowledgebase-hub ya privatizados).
