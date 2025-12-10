// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// OpenZeppelin 라이브러리에서 ERC20과 Ownable 계약을 가져옵니다.
import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title MyToken
 * @dev Sepolia 테스트를 위한 기본적인 ERC-20 토큰 구현입니다.
 */
contract MyToken is ERC20, Ownable {
    // 토큰은 18자리 소수점(decimals)을 사용합니다.
    // 초기 공급량: 1,000,000 * 10^18
    uint256 private constant INITIAL_SUPPLY = 1_000_000 * 10**18;

    // 에어드랍(토큰 드랍) 관련 상태변수
    // 한 주소가 이미 토큰을 신청했는지 여부를 기록
    mapping(address => bool) public hasClaimed;

    // 에어드랍 금액 (예: 1000 MTK)
    // decimals() == 18 기준 → 1000 * 10^18
    uint256 public constant AIRDROP_AMOUNT = 1000 * 10**18;

    // 생성자: 토큰 이름과 심볼을 설정하고, 배포자에게 초기 공급량을 발행합니다.
    // 배포자는 자동으로 토큰의 소유자(Owner)가 됩니다.
    constructor(address initialOwner)
        ERC20("MyToken", "MTK")
        Ownable(initialOwner)
    {
        // 배포자(initialOwner)에게 초기 토큰을 발행(Mint)합니다.
        _mint(initialOwner, INITIAL_SUPPLY);
    }

    // 추가 기능: 소각(Burn) 기능 (선택 사항)
    function burn(uint256 amount) public {
        _burn(msg.sender, amount);
    }

    // 토큰 드랍(에어드랍) 기능
    // - 누구나 홈페이지(프론트)에서 이 함수를 호출해 신청 가능
    // - 한 주소당 한 번만 신청 가능
    // - Owner가 가진 토큰에서 AIRDROP_AMOUNT 만큼을 신청자에게 전송
    function requestTokens() external {
        // 이미 신청한 적이 있으면 막기 (한 번만 지급)
        require(!hasClaimed[msg.sender], "Airdrop already claimed");

        // Owner가 충분한 잔고를 가지고 있는지 확인
        require(
            balanceOf(owner()) >= AIRDROP_AMOUNT,
            "Not enough tokens in owner balance"
        );

        // 신청한 상태로 표시
        hasClaimed[msg.sender] = true;

        // Owner → 신청자(msg.sender)로 토큰 전송
        _transfer(owner(), msg.sender, AIRDROP_AMOUNT);
    }
}
