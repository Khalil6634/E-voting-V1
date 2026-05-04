import React from "react";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ChevronRight } from "lucide-react";

interface DatasCards {
  Title: string;
  description: string;
}

interface Explanation {
  Header: string;
  title: string;
  image: string;
}

export const CardsContent: React.FC<DatasCards> = ({ Title, description }) => (
  <>
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-[#2D4B3E]">
          {Title}
        </CardTitle>
        <CardDescription className="w-70 text-[#2D4B3E]">
          {description}
        </CardDescription>
        <CardAction>
          <ChevronRight />
        </CardAction>
      </CardHeader>
      <CardFooter>
        <p>Visit Link</p>
      </CardFooter>
    </Card>
  </>
);

export const Cardsexplanation: React.FC<Explanation> = (props) => (
  <div className="w-150 max-md:w-full h-auto rounded-md flex justify-center items-center p-4 gap-5 max-md:p-2 max-md:gap-3">
    <div className="gap-2 grid p-4">
      <h1 className="text-2xl font-bold text-yellow-600">{props.Header}</h1>
      <p className="text-xs max-md:text-[8px]">{props.title}</p>
    </div>
    <img
      className="w-40 h-40 max-md:w-25 max-md:h-40 object-cover"
      src={props.image}
      alt=""
    />
  </div>
);
