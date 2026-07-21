import { Team } from "@/types/team";


export function createTeamOrder(
  teams: Team[],
  startTeam: string,
  direction: "clockwise" | "anticlockwise"
) {

  const startIndex = teams.findIndex(
    team => team.id === startTeam
  );


  const orderedTeams = [
    ...teams.slice(startIndex),
    ...teams.slice(0, startIndex)
  ];


  if(direction === "clockwise"){
    return orderedTeams;
  }


  return orderedTeams.reverse();

}