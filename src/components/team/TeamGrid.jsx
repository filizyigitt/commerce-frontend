import TeamCard from "./TeamCard";
import { teamMembers } from "../../data/team";

export default function TeamGrid() {

  return (

    <section className="pb-24">

      <div className="
      max-w-7xl
      mx-auto
      px-4
      ">

        {/* GRID */}

        <div className="
        grid
        grid-cols-1
        sm:grid-cols-2
        lg:grid-cols-3
        gap-8
        ">

          {teamMembers.map((member)=>(

            <TeamCard
              key={member.id}
              member={member}
            />

          ))}

        </div>

      </div>

    </section>

  );

}