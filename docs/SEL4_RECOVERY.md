# seL4 repository recovery

Owner-directed relocation from the gaming repository to TrillionOS-Security.

Source: Anselm04/TrillionEngine commit `9800904eb65c849a6e334b39e720cf3bba4fe51c`. The active simulation build is `microkernel/sel4/build.sh` and the corresponding workflow is `.github/workflows/microkernel-ci.yml`. The recovered `sel4/bootstrap.sh`, `sel4/dependencies.lock`, `sel4/settings.cmake` and `sel4/trillion/` are historical integration files retained verbatim for provenance, not a second active qualification path. The existing `sel4/manifest.lock` and source verification workflow remain unchanged. Existing upstream pins agree on seL4 16.0.0, the kernel and test manifest revisions.

Source files must be compared by blob hash and mode, and the destination build and boot checks must pass before any removal from the gaming repository. The debug simulation is not a production kernel configuration or a platform-wide formal proof. December 11–12 Codex implementation and original test evidence are not included in this recovery because they have not been located.

The x86-64 simulation build applies the upstream [x86 boot section backport](https://github.com/seL4/seL4/commit/539719d85e9d4dd7bb5c07493a726f8acb482fc7) after checking all build source pins. The pinned release's `head.S` declares `.boot.text` without ELF flags. The backport marks it allocatable and executable and supplies explicit flags for the other bootstrap sections. It also preserves the upstream PC99 linker expression fix. The pristine source verification workflow still checks the unpatched 16.0.0 checkout. Build and boot evidence applies to the pinned source plus this backport.
