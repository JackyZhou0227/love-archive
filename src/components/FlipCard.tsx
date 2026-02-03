import { Component } from 'react';
import './FlipCard.css';

interface FlipCardProps {
  value: number;
  label: string;
  minDigits?: number;
}

interface DigitState {
  isFlipping: boolean;
  currentDigit: string;
  nextDigit: string;
}

interface FlipCardState {
  digits: DigitState[];
}

export default class FlipCard extends Component<FlipCardProps, FlipCardState> {
  private timers: number[] = [];

  constructor(props: FlipCardProps) {
    super(props);
    const digits = this.getDigits(props.value);
    this.state = {
      digits: digits.map(digit => ({
        isFlipping: false,
        currentDigit: digit,
        nextDigit: digit
      }))
    };
  }

  componentDidUpdate(prevProps: FlipCardProps) {
    if (prevProps.value !== this.props.value) {
      this.updateDigits(this.props.value);
    }
  }

  componentWillUnmount() {
    this.timers.forEach(timer => clearTimeout(timer));
  }

  getDigits(value: number): string[] {
    const minDigits = this.props.minDigits || 2;
    const valueStr = value.toString();
    const paddedStr = valueStr.padStart(minDigits, '0');
    return paddedStr.split('');
  }

  updateDigits(nextValue: number) {
    const currentDigits = this.state.digits.map(d => d.currentDigit).join('');
    const nextDigits = this.getDigits(nextValue);

    // 如果位数不同，直接更新所有数字
    if (currentDigits.length !== nextDigits.length) {
      this.setState({
        digits: nextDigits.map(digit => ({
          isFlipping: false,
          currentDigit: digit,
          nextDigit: digit
        }))
      });
      return;
    }

    // 只翻转有变化的位数
    const newDigits = this.state.digits.map((digitState, index) => {
      const nextDigit = nextDigits[index];
      if (digitState.currentDigit !== nextDigit && !digitState.isFlipping) {
        // 开始翻转
        setTimeout(() => {
          this.flipDigit(index, nextDigit);
        }, 0);
        return {
          ...digitState,
          isFlipping: true,
          nextDigit: nextDigit
        };
      }
      return digitState;
    });

    this.setState({ digits: newDigits });
  }

  flipDigit(index: number, nextDigit: string) {
    const timer = window.setTimeout(() => {
      this.setState(prevState => {
        const newDigits = [...prevState.digits];
        newDigits[index] = {
          isFlipping: false,
          currentDigit: nextDigit,
          nextDigit: nextDigit
        };
        return { digits: newDigits };
      });
    }, 600);
    this.timers.push(timer);
  }

  renderDigit(digitState: DigitState, index: number) {
    const { isFlipping, currentDigit, nextDigit } = digitState;
    return (
      <div key={index} className={`M-Flipper down ${isFlipping ? 'go' : ''}`}>
        <div className={`digital front number${currentDigit}`}></div>
        <div className={`digital back number${nextDigit}`}></div>
      </div>
    );
  }

  render() {
    const { label } = this.props;
    const { digits } = this.state;

    return (
      <div className="flip-card-container">
        <div className="FlipClock">
          {digits.map((digit, index) => this.renderDigit(digit, index))}
        </div>
        <span className="flip-label">
          {label}
        </span>
      </div>
    );
  }
}
