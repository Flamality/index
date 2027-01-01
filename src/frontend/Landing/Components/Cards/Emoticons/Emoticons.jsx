import React, { useState, useEffect, useRef } from "react";
import { emoticons as emotes } from "./emoticon_list";
import styles from "./Emoticons.module.css";

const BRAILLE_BLANK = "⠀";
const WIDTH = 100;
const HEIGHT = 40;

function stringToArray(str) {
  const lines = str.replace(/^\n|\n$/g, "").split("\n");

  const width = Math.max(...lines.map((line) => line.length));
  const height = lines.length;

  return lines.map((line) =>
    Array.from({ length: width }, (_, x) => line[x] || BRAILLE_BLANK),
  );
}

function centerArray(arr) {
  const height = arr.length;
  const width = Math.max(...arr.map((row) => row.length));

  const top = Math.floor((HEIGHT - height) / 2);
  const left = Math.floor((WIDTH - width) / 2);

  return Array.from({ length: HEIGHT }, (_, y) =>
    Array.from({ length: WIDTH }, (_, x) => {
      const sourceY = y - top;
      const sourceX = x - left;

      return arr[sourceY]?.[sourceX] ?? BRAILLE_BLANK;
    }),
  );
}

// Braille characters occupy U+2800 through U+28FF.
function randomBraille() {
  return String.fromCharCode(0x2800 + Math.floor(Math.random() * 256));
}

function getDifferentPositions(oldArr, newArr) {
  const positions = [];

  oldArr.forEach((row, y) => {
    row.forEach((char, x) => {
      if (char !== newArr[y][x]) {
        positions.push({ x, y });
      }
    });
  });

  return positions;
}

export default function Emoticons() {
  const [index, setIndex] = useState(0);
  const [current, setCurrent] = useState(() =>
    centerArray(stringToArray(emotes[0])),
  );

  const [display, setDisplay] = useState(current);
  const [animating, setAnimating] = useState(false);

  const timer = useRef(null);

  useEffect(() => {
    return () => clearInterval(timer.current);
  }, []);

  const change = () => {
    if (animating || emotes.length < 2) return;

    setAnimating(true);

    const nextIndex = (index + 1) % emotes.length;
    const next = centerArray(stringToArray(emotes[nextIndex]));

    const positions = getDifferentPositions(current, next);

    const working = current.map((row) => [...row]);

    let completed = 0;

    positions.forEach(({ x, y }) => {
      const duration = 150 + Math.random() * 550;

      const speed = 20 + Math.random() * 600;

      let elapsed = 0;

      const interval = setInterval(() => {
        elapsed += speed;

        working[y][x] = randomBraille();

        if (elapsed >= duration) {
          clearInterval(interval);
          working[y][x] = next[y][x];
          completed++;
        }

        setDisplay(working.map((row) => [...row]));

        if (completed === positions.length) {
          setCurrent(next);
          setIndex(nextIndex);
          setAnimating(false);
        }
      }, speed);
    });

    if (positions.length === 0) {
      setCurrent(next);
      setIndex(nextIndex);
      setAnimating(false);
    }
  };

  return (
    <div className={styles.container} onClick={change}>
      <p className={styles.description}>
        Cool Things & Stuff that interests me
      </p>
      <pre className={styles.art}>
        {display.map((row) => row.join("")).join("\n")}
      </pre>
      <div className={styles.timeLine}>
        <p>
          {index + 1} / {emotes.length}
        </p>
        <p>Click to change</p>
        {/* <div
          className={styles.timeLineFill}
          style={{
            width: `${((DURATION - timeTillNextChange) / DURATION) * 100}%`,
          }}
        ></div> */}
      </div>
    </div>
  );
}
