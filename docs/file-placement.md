# Files to copy from the old project

Copy these files into the new clean portfolio folder before running full local inference:

## Required

```text
OLD_PROJECT/models/chexpert_multilabel_best_model.pth
→ NEW_PROJECT/models/chexpert_multilabel_best_model.pth
```

## Optional

```text
OLD_PROJECT/data/test_xray .png
→ NEW_PROJECT/data/examples/test_xray.png
```

The model checkpoint is excluded from GitHub by `.gitignore`.
