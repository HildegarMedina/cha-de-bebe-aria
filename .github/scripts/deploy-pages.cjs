module.exports = async ({ github, context, core, artifactId, wait = ms => new Promise(resolve => setTimeout(resolve, ms)), attempts = 120 }) => {
  if (!/^\d+$/.test(String(artifactId || ''))) throw new Error('La subida no devolvió un identificador de artefacto válido.');
  const repo = context.repo;
  const { data: deployment } = await github.request('POST /repos/{owner}/{repo}/pages/deployments', {
    ...repo,
    artifact_id: Number(artifactId),
    pages_build_version: context.sha,
    oidc_token: await core.getIDToken()
  });
  const deploymentId = deployment.id || deployment.status_url?.split('/').pop() || context.sha;
  core.setOutput('page_url', deployment.page_url);
  try {
    for (let attempt = 0; attempt < attempts; attempt++) {
      await wait(5000);
      let status;
      try {
        const result = await github.request('GET /repos/{owner}/{repo}/pages/deployments/{deploymentId}', { ...repo, deploymentId });
        status = result.data.status;
      } catch (error) {
        if (error.status === 429 || error.status >= 500) {
          core.warning(`Consulta temporalmente no disponible (${error.status}); se reintentará.`);
          continue;
        }
        throw error;
      }
      if (status === 'succeed') {
        core.info('GitHub Pages publicado correctamente.');
        return;
      }
      if (['deployment_failed', 'deployment_content_failed', 'deployment_cancelled', 'deployment_lost', 'cancelled', 'failed'].includes(status)) {
        throw new Error(`GitHub Pages rechazó la publicación: ${status}`);
      }
      core.info(`Estado de GitHub Pages: ${status}`);
    }
    throw new Error('GitHub Pages no terminó la publicación en diez minutos.');
  } catch (error) {
    try {
      await github.request('POST /repos/{owner}/{repo}/pages/deployments/{deploymentId}/cancel', { ...repo, deploymentId });
    } catch { /* Preserve the original deployment error. */ }
    throw error;
  }
};
