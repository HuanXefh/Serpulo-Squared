/*
  ========================================
  Section: Definition
  ========================================
*/


  if(!checkVersion("serp2", [
    "lovec", "101.2.26052701",
  ])) return;


  /* <---------- import ----------> */


  /* <---------- load ----------> */


/*
  ========================================
  Section: Application
  ========================================
*/




  MDL_util.localizeModMeta("serp2");




  MDL_event._c_onLoad(() => {


    Vars.content.items().each(itm => MDL_content._mod(itm) === "serp2", itm => {
      itm.shownPlanets.addAll(Planets.serpulo);
      itm.databaseTabs.addAll(Planets.serpulo);
    });
    Vars.content.liquids().each(liq => MDL_content._mod(liq) === "serp2", liq => {
      liq.shownPlanets.addAll(Planets.serpulo);
      liq.databaseTabs.addAll(Planets.serpulo);
    });


  }, 25317720);
