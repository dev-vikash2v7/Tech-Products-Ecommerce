import moment from 'moment';

export function getRelativeTime(inputDate: any) {
  const currentDate = moment();
  const inputMoment = moment(inputDate);

  const weeksDiff = currentDate.diff(inputMoment, 'weeks');
  const monthsDiff = currentDate.diff(inputMoment, 'months');

  if (weeksDiff < 7) {
    return `${weeksDiff} week${weeksDiff === 1 ? '' : 's'} ago`;
  } else if (monthsDiff < 4) {
    return `${monthsDiff} month${monthsDiff === 1 ? '' : 's'} ago`;
  } else if (monthsDiff < 12) {
    return 'Less than a year ago';
  } else {
    return 'More than a year ago';
  }
}

export function addPoundSymbol(inputString: any) {
  if (!inputString) return;
  // Check if the inputString contains the pound symbol (£)
  if (inputString.includes('£')) {
    // If it already contains £, return the string as it is
    return inputString;
  } else {
    // If it does not contain £, add £ to the beginning of the string and return
    return '£' + inputString;
  }
}
