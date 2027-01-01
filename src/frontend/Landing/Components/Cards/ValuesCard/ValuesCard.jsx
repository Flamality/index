import React from "react";
import styles from "./ValuesCard.module.css";
import VCard from "./VCard";
import { FaGlobe, FaHeart, FaRobot } from "react-icons/fa6";
import LoopCarousel from "../../../../../components/core/elements/inputs/coursel/Coursel";
export default function ValuesCard() {
  return (
    <div className={styles.container}>
      <hr />
      <h2>My Values</h2>
      <LoopCarousel
        items={[
          <VCard
            title="LGBTQ+ Rights & Equality"
            desc="I believe everyone deserves the freedom to be themselves without fear of judgement, discrimination, or persecution. Love, identity, and expression should never be reasons someone is treated differently or made to feel less deserving of respect. As a pansexual I love and will fight for equality and acceptance for all."
            Icon={FaHeart}
            color="ff7777"
          />,
          <VCard
            title="Anti-AI"
            desc="I believe creativity is something deeply human, built on individuality, emotion, experience, and imagination. Technology should exist to support and empower creators, not replace their work, exploit their creations, or take away the value of human expression. All art I use as my brand and in my projects is created by fellow humans, people like you."
            Icon={FaRobot}
            color="bbbbdd"
          />,
          <VCard
            title="Freedom on the Internet"
            desc="The internet should remain a place for creativity, expression, exploration, and connection. I believe in protecting online freedom, resisting unnecessary censorship, and keeping the internet accessible to everyone."
            Icon={FaGlobe}
            color="11aa44"
          />,
        ]}
      ></LoopCarousel>
    </div>
  );
}
