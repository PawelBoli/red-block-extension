class RedBlockExtension {
  getInfo() {
    return {
      id: 'redblock',
      name: 'Red Block',
      color1: '#ff0000', // Bright red
      color2: '#cc0000',
      blocks: [
        {
          opcode: 'triggerRed',
          blockType: Scratch.BlockType.HAT,
          text: '🔴 red block triggered',
          arguments: {}
        },
        {
          opcode: 'redAlert',
          blockType: Scratch.BlockType.COMMAND,
          text: 'red alert: say [message]',
          arguments: {
            message: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: 'System breach!'
            }
          }
        },
        {
          opcode: 'glitchEffect',
          blockType: Scratch.BlockType.COMMAND,
          text: 'apply glitch effect to sprite',
          arguments: {}
        }
      ]
    };
  }

  triggerRed() {
    return true; // Hat block always triggers
  }

  redAlert(args) {
    alert(args.message); // Pops up a message
  }

  glitchEffect(args, util) {
    const target = util.target;
    if (target) {
      target.setXY(Math.random() * 240 - 120, Math.random() * 180 - 90);
      target.setRotationStyle('left-right');
      target.setDirection(Math.random() * 360);
      target.setSize(Math.random() * 200);
    }
  }
}

Scratch.extensions.register(new RedBlockExtension());
