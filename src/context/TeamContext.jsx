
import {
  createContext,
  useState,
  useEffect,
} from "react";

import { teamData } from "../data/teamData";

export const TeamContext = createContext();

export function TeamProvider({ children }) {
  const [members, setMembers] = useState(() => {
    const savedMembers = localStorage.getItem("members");

    if (savedMembers) {
      try {
        return JSON.parse(savedMembers);
      } catch {
        return teamData;
      }
    }

    return teamData;
  });

  useEffect(() => {
    localStorage.setItem("members", JSON.stringify(members));
  }, [members]);

  const addMember = (newMember) => {
    setMembers((previousMembers) => [
      ...previousMembers,
      newMember,
    ]);
  };

  const updateMember = (updatedMember) => {
    setMembers((previousMembers) =>
      previousMembers.map((member) =>
        member.id === updatedMember.id
          ? updatedMember
          : member
      )
    );
  };

  const deleteMember = (memberId) => {
    setMembers((previousMembers) =>
      previousMembers.filter(
        (member) => member.id !== memberId
      )
    );
  };

  // Replace all team members during data import.
  const replaceMembers = (newMembers) => {
    localStorage.setItem("members", JSON.stringify(newMembers));
    setMembers(newMembers);
  };

  // Restore original sample team members.
  const resetMembers = () => {
    localStorage.setItem("members", JSON.stringify(teamData));
    setMembers(teamData);
  };

  return (
    <TeamContext.Provider
      value={{
        members,
        addMember,
        updateMember,
        deleteMember,
        replaceMembers,
        resetMembers,
      }}
    >
      {children}
    </TeamContext.Provider>
  );
}
