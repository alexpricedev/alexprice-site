import { initSoftwareFactory } from "@client/pages/software-factory";

// One bundle for the whole site. Each page opts in by name. A page that needs no
// behaviour (the home page, an error page) doesn't load it at all.
if (document.body.dataset.page === "software-factory") {
  initSoftwareFactory();
}
