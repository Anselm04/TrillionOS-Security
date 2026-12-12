# seL4 repository recovery

Owner-directed relocation from the gaming repository to TrillionOS-Security.

Source: Anselm04/TrillionEngine commit `9800904eb65c849a6e334b39e720cf3bba4fe51c`. The active simulation build is `microkernel/sel4/build.sh` and the corresponding workflow is `.github/workflows/microkernel-ci.yml`. The recovered `sel4/bootstrap.sh`, `sel4/dependencies.lock`, `sel4/settings.cmake` and `sel4/trillion/` are historical integration files retained verbatim for provenance, not a second active qualification path. The existing `sel4/manifest.lock` and source verification workflow remain unchanged. Existing upstream pins agree on seL4 16.0.0, the kernel and test manifest revisions.

Source files must be compared by blob hash and mode, and the destination build and boot checks must pass before any removal from the gaming repository. The debug simulation is not a production kernel configuration or a platform-wide formal proof. December 11–12 Codex implementation and original test evidence are not included in this recovery because they have not been located.
