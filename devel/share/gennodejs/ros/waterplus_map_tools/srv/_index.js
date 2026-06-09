
"use strict";

let GetNumOfWaypoints = require('./GetNumOfWaypoints.js')
let SaveWaypoints = require('./SaveWaypoints.js')
let GetChargerByName = require('./GetChargerByName.js')
let AddNewWaypoint = require('./AddNewWaypoint.js')
let GetWaypointByName = require('./GetWaypointByName.js')
let GetWaypointByIndex = require('./GetWaypointByIndex.js')

module.exports = {
  GetNumOfWaypoints: GetNumOfWaypoints,
  SaveWaypoints: SaveWaypoints,
  GetChargerByName: GetChargerByName,
  AddNewWaypoint: AddNewWaypoint,
  GetWaypointByName: GetWaypointByName,
  GetWaypointByIndex: GetWaypointByIndex,
};
