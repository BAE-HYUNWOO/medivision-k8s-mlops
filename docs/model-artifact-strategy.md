# Model Artifact Strategy

Large model files should not be committed to GitHub.

Current local demo path:

```text
models/chexpert_multilabel_best_model.pth
```

Recommended options:

1. **Local demo**: keep the checkpoint in `models/` and build it into the local Docker image.
2. **GitHub Release**: upload the checkpoint as a release asset and document the download step.
3. **Object storage**: store the checkpoint in S3/GCS/Azure Blob and download it at container startup.
4. **PersistentVolume**: mount the model file into `/app/models` inside the model API pod.

For a public portfolio repository, keep only:

```text
models/README.md
models/.gitkeep
```

and explain where the checkpoint should be placed.
