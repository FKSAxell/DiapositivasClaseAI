/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { SlideController } from './components/SlideController';
import { Slide1, Slide2, Slide3, Slide4 } from './components/slides/SlidesPart1';
import { Slide5, Slide6, Slide7, Slide8 } from './components/slides/SlidesPart2';
import { Slide9, Slide10 } from './components/slides/SlidesPart3';

export default function App() {
  const slides = [
    <Slide1 key="1" />,
    <Slide2 key="2" />,
    <Slide3 key="3" />,
    <Slide4 key="4" />,
    <Slide5 key="5" />,
    <Slide6 key="6" />,
    <Slide7 key="7" />,
    <Slide8 key="8" />,
    <Slide9 key="9" />,
    <Slide10 key="10" />
  ];

  return <SlideController slides={slides} />;
}
