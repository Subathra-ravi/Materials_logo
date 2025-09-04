

import './App.css';
import ComboBox from './components/Autocomplete';

import CountrySelect from './components/Country';
import Demo from './components/Demo';
import Music from './components/Music';
import IconButtons from './components/Button';
import CheckboxLabels from './components/Checkbox';
import RowRadioButtonsGroup from './components/Raidogroup';
import BasicAlerts from './components/Alert';
import AccordionUsage from './components/Accordion';
import ResponsiveAppBar from './components/Appbar';
import BasicGrid from './components/Grid';
import ImgMediaCard from './components/Card';



function App() {
  return (
    <div className="App">
      <ResponsiveAppBar />
      <Demo />
      <Music />
      <ComboBox />
      <CountrySelect />
      <IconButtons />
      <CheckboxLabels />
      <RowRadioButtonsGroup />
      <BasicAlerts />
      <AccordionUsage />
      <BasicGrid />
      <ImgMediaCard />

    </div>
  );
}

export default App;
