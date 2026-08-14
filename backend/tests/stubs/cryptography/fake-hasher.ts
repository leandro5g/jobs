import { HashGenerator } from "@/domains/core/application/gateways/cryptography/hash-generator.gateway"

export class FakeHasher implements HashGenerator {
  public async compare(plain: string, hash: string): Promise<boolean> {
    return plain === hash
  }

  public async hash(plain: string): Promise<string> {
    return plain
  }
}